import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateAppointmentSettingDto } from 'src/module/appointment/dto/create-appointment-setting.dto';
import { CreateAppointmentDto } from 'src/module/appointment/dto/create-appointment.dto';
import { GetAppointmentSlotsByMonthDto } from 'src/module/appointment/dto/get-appointment-slot-by-month';
import { GetAppointmentSlotsDto } from 'src/module/appointment/dto/get-appointment-slots.dto';
import { AppointmentSettingEntity } from 'src/module/appointment/entities/appointment-setting.entity';
import { AppointmentSlotEntity, AppointmentSlotStatus } from 'src/module/appointment/entities/appointment-slot.entity';
import { AppointmentEntity, AppointmentStatus, PatientType } from 'src/module/appointment/entities/appointment.entity';
import { PatientEntity } from 'src/module/patient/entities/patient.entity';
import { Between, In, Repository } from 'typeorm';

@Injectable()
export class AppointmentService {
  constructor(
    @InjectRepository(AppointmentEntity) private readonly appointmentRepository: Repository<AppointmentEntity>,
    @InjectRepository(AppointmentSettingEntity) private readonly settingRepo: Repository<AppointmentSettingEntity>,
    @InjectRepository(AppointmentSlotEntity) private readonly slotRepository: Repository<AppointmentSlotEntity>,
    @InjectRepository(PatientEntity) private readonly patientRepository: Repository<PatientEntity>,
  ) {}

  async createOrUpdateAppointmentSetting(dto: CreateAppointmentSettingDto) {
    await this.settingRepo.update({ isActive: true }, { isActive: false });

    const setting = this.settingRepo.create({
      slotDuration: dto.slotDuration,
      isActive: true,
    });

    return this.settingRepo.save(setting);
  }

  async getAvailableSlots(dto: GetAppointmentSlotsDto) {
    const slots = await this.slotRepository.find({
      where: {
        doctorId: dto.doctorId,
        workDate: dto.workDate,
      },
      order: {
        startTime: 'ASC',
      },
    });

    return slots.map((s) => ({
      slotId: s.id,
      startTime: s.startTime,
      endTime: s.endTime,
      status: s.status,
    }));
  }

  async getAppointmentSlotsByMonth(dto: GetAppointmentSlotsByMonthDto) {
    const { doctorId, month, year } = dto;

    const firstDay = this.getFirstDayOfMonth(month, year);
    const lastDay = this.getLastDayOfMonth(month, year);

    const slots = await this.slotRepository.find({
      where: {
        doctorId,
        workDate: Between(firstDay, lastDay),
      },
      order: {
        workDate: 'ASC',
        startTime: 'ASC',
      },
    });

    const slotsByDay = this.groupSlotsByDay(slots);

    const totalSlots = slots.length;
    const availableSlots = slots.filter((slot) => slot.status === AppointmentSlotStatus.AVAILABLE).length;
    const bookedSlots = slots.filter((slot) => slot.status === AppointmentSlotStatus.BOOKED).length;

    return {
      month,
      year,
      doctorId,
      totalSlots,
      availableSlots,
      bookedSlots,
      slotsByDay,
    };
  }

  async createAppointment(dto: CreateAppointmentDto, userId: number) {
    const slot = await this.slotRepository.findOne({
      where: { id: dto.slotId },
    });

    if (!slot) {
      throw new NotFoundException(`Slot với ID ${dto.slotId} không tồn tại`);
    }

    if (slot.status === AppointmentSlotStatus.BOOKED) {
      throw new BadRequestException('Slot này đã được đặt');
    }

    const existingAppointment = await this.appointmentRepository.findOne({
      where: {
        slotId: dto.slotId,
        status: In([AppointmentStatus.PENDING, AppointmentStatus.CONFIRMED]),
      },
    });

    if (existingAppointment) {
      throw new BadRequestException('Slot này đã có lịch hẹn');
    }

    let patientInfo = {
      fullName: dto.fullName,
      phone: dto.phone,
      email: dto.email || null,
      dateOfBirth: dto.dateOfBirth ? new Date(dto.dateOfBirth) : null,
      gender: dto.gender !== undefined ? dto.gender : true,
      address: dto.address || null,
      identityCard: dto.identityCard || null,
    };

    if (dto.patientId) {
      console.log('PatientId provided, fetching patient data...');
      const patient = await this.patientRepository.findOne({
        where: { Patient_ID: dto.patientId },
      });

      if (!patient) {
        throw new NotFoundException(`Bệnh nhân với ID ${dto.patientId} không tồn tại`);
      }

      patientInfo = {
        fullName: dto.fullName || patient.Patient_Name,
        phone: dto.phone || patient.Telephone || '',
        email: dto.email || patient.Email || null,
        dateOfBirth: dto.dateOfBirth ? new Date(dto.dateOfBirth) : patient.DOB || null,
        gender: dto.gender !== undefined ? dto.gender : patient.Sex,
        address: dto.address || patient.Address || null,
        identityCard: dto.identityCard || patient.IdentifyNum || null,
      };

      console.log('Updated Patient Info from DB:', patientInfo);
    }

    const appointmentData = {
      slotId: dto.slotId,
      patientId: dto.patientId || null,
      fullName: patientInfo.fullName,
      phone: patientInfo.phone,
      email: patientInfo.email,
      dateOfBirth: patientInfo.dateOfBirth,
      gender: patientInfo.gender,
      address: patientInfo.address,
      identityCard: patientInfo.identityCard,
      reason: dto.reason || null,
      symptoms: dto.symptoms || null,
      notes: dto.notes || null,
      status: AppointmentStatus.PENDING,
      patientType: dto.patientId ? PatientType.EXISTING : PatientType.NEW,
      bookedBy: userId || null,
      bookedAt: new Date(),
    };

    const appointment = this.appointmentRepository.create(appointmentData);

    const savedAppointment = await this.appointmentRepository.save(appointment);

    await this.slotRepository.update({ id: dto.slotId }, { status: AppointmentSlotStatus.BOOKED });

    const result = {
      appointmentId: savedAppointment.appointmentId,
      slotId: savedAppointment.slotId,
      patientId: savedAppointment.patientId,
      fullName: savedAppointment.fullName,
      phone: savedAppointment.phone,
      email: savedAppointment.email,
      dateOfBirth: savedAppointment.dateOfBirth,
      gender: savedAppointment.gender,
      address: savedAppointment.address,
      status: savedAppointment.status,
      patientType: savedAppointment.patientType,
      bookedAt: savedAppointment.bookedAt,
    };

    return result;
  }

  async getAppointmentSlotDetail(slotId: number) {
    const slot = await this.slotRepository.findOne({
      where: { id: slotId },
    });

    if (!slot) {
      throw new NotFoundException(`Slot với ID ${slotId} không tồn tại`);
    }

    let appointmentInfo = null;
    if (slot.status === AppointmentSlotStatus.BOOKED) {
      const appointment = await this.appointmentRepository.findOne({
        where: {
          slotId: slotId,
          status: In([AppointmentStatus.PENDING, AppointmentStatus.CONFIRMED, AppointmentStatus.CHECKED_IN]),
        },
      });

      if (appointment) {
        appointmentInfo = {
          appointmentId: appointment.appointmentId,
          patientId: appointment.patientId,
          fullName: appointment.fullName,
          phone: appointment.phone,
          email: appointment.email,
          dateOfBirth: appointment.dateOfBirth,
          gender: appointment.gender,
          address: appointment.address,
          identityCard: appointment.identityCard,
          reason: appointment.reason,
          symptoms: appointment.symptoms,
          notes: appointment.notes,
          status: appointment.status,
          patientType: appointment.patientType,
          bookedBy: appointment.bookedBy,
          bookedAt: appointment.bookedAt,
          confirmedAt: appointment.confirmedAt,
          createdAt: appointment.createdAt,
        };
      }
    }

    const result = {
      slot: {
        id: slot.id,
        doctorId: slot.doctorId,
        centerId: slot.centerId,
        workDate: slot.workDate,
        startTime: slot.startTime,
        endTime: slot.endTime,
        status: slot.status,
        lockedBy: slot.lockedBy,
        lockedAt: slot.lockedAt,
        createdAt: slot.createdAt,
      },
      appointment: appointmentInfo,
    };

    return result;
  }

  private getFirstDayOfMonth(month: number, year: number): string {
    const date = new Date(year, month - 1, 1);
    return this.formatDate(date);
  }

  private getLastDayOfMonth(month: number, year: number): string {
    const date = new Date(year, month, 0);
    return this.formatDate(date);
  }

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private groupSlotsByDay(slots: AppointmentSlotEntity[]) {
    const groupedMap = new Map<string, any>();

    slots.forEach((slot) => {
      const date = slot.workDate;
      if (!groupedMap.has(date)) {
        groupedMap.set(date, []);
      }
      groupedMap.get(date)!.push(this.mapToResponseDto(slot));
    });

    const result = Array.from(groupedMap.entries())
      .map(([date, slots]) => ({
        date,
        slots,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    return result;
  }

  private mapToResponseDto(entity: AppointmentSlotEntity) {
    return {
      id: entity.id,
      doctorId: entity.doctorId,
      centerId: entity.centerId,
      workDate: entity.workDate,
      startTime: entity.startTime,
      endTime: entity.endTime,
      status: entity.status,
      lockedBy: entity.lockedBy,
      lockedAt: entity.lockedAt,
      createdAt: entity.createdAt,
    };
  }
}
