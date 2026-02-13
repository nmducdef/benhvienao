import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AppointmentSettingEntity } from 'src/module/appointment/entities/appointment-setting.entity';
import { AppointmentSlotEntity, AppointmentSlotStatus } from 'src/module/appointment/entities/appointment-slot.entity';
import { CreateDoctorWorkingTimeDto } from 'src/module/doctor-workingtime/dto/create-doctor-working-time.dto';
import { GetDoctorScheduleDto } from 'src/module/doctor-workingtime/dto/get-schedule-doctor.dto';
import { DoctorWorkingTimeEntity } from 'src/module/doctor-workingtime/entities/doctor-workingtime.entity';
import { DoctorEntity } from 'src/module/doctor/entities/doctor.entity';
import { UserEntity } from 'src/module/user/entities/user.entity';
import { Between, DataSource, EntityManager, Repository } from 'typeorm';

@Injectable()
export class DoctorWorkingtimeService {
  constructor(
    private readonly dataSource: DataSource,

    @InjectRepository(DoctorWorkingTimeEntity)
    private readonly workingTimeRepository: Repository<DoctorWorkingTimeEntity>,

    @InjectRepository(AppointmentSlotEntity)
    private readonly slotRepository: Repository<AppointmentSlotEntity>,

    @InjectRepository(AppointmentSettingEntity)
    private readonly settingRepository: Repository<AppointmentSettingEntity>,

    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async getDoctorSchedule(dto: GetDoctorScheduleDto) {
    const { doctorId, fromDate, toDate } = dto;

    const parseLocalDate = (dateStr: string) => new Date(`${dateStr}T00:00:00+07:00`);

    const formatDate = (date: Date) => {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, '0');
      const d = String(date.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    };

    const getWeekStart = (date: Date) => {
      const day = date.getDay();
      const diff = day === 0 ? -6 : 1 - day;
      const monday = new Date(date);
      monday.setDate(date.getDate() + diff);
      monday.setHours(0, 0, 0, 0);
      return monday;
    };

    const getWeekEnd = (start: Date) => {
      const end = new Date(start);
      end.setDate(start.getDate() + 6);
      end.setHours(23, 59, 59, 999);
      return end;
    };

    const getDayName = (date: Date) =>
      ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'][date.getDay()];

    let startDate: Date;
    let endDate: Date;

    if (fromDate && toDate) {
      startDate = parseLocalDate(fromDate);
      endDate = parseLocalDate(toDate);
      endDate.setHours(23, 59, 59, 999);
    } else if (fromDate) {
      startDate = getWeekStart(parseLocalDate(fromDate));
      endDate = getWeekEnd(startDate);
    } else {
      const today = new Date();
      startDate = getWeekStart(today);
      endDate = getWeekEnd(startDate);
    }

    const schedules = await this.workingTimeRepository.find({
      where: {
        doctorId,
        workDate: Between(startDate, endDate),
        isActive: true,
      },
      order: {
        workDate: 'ASC',
        workShift: 'ASC',
      },
    });

    const days: Date[] = [];
    const cursor = new Date(startDate);

    while (cursor <= endDate) {
      days.push(new Date(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }

    return {
      doctorId,
      weekStart: formatDate(startDate),
      weekEnd: formatDate(endDate),
      schedule: days.map((date) => {
        const dateStr = formatDate(date);
        const shifts = schedules.filter((s) => formatDate(new Date(s.workDate)) === dateStr);

        return {
          date: dateStr,
          dayOfWeek: getDayName(date),
          shifts: shifts.map((s) => ({
            workingTimeId: s.workingTimeId,
            workShift: s.workShift,
            startTime: s.startTime,
            endTime: s.endTime,
          })),
        };
      }),
    };
  }

  async createWorkingTime(dto: CreateDoctorWorkingTimeDto) {
    if (dto.startTime >= dto.endTime) {
      throw new BadRequestException('StartTime phải nhỏ hơn EndTime');
    }

    return this.dataSource.transaction(async (manager) => {
      const existed = await manager.findOne(DoctorWorkingTimeEntity, {
        where: {
          doctorId: dto.doctorId,
          workDate: new Date(dto.workDate),
          workShift: dto.workShift,
          isActive: true,
        },
      });

      if (existed) {
        throw new BadRequestException('Ca làm việc đã tồn tại');
      }

      const centerId = await this.getCenterIdByDoctorId(dto.doctorId, manager);

      const workingTime = manager.create(DoctorWorkingTimeEntity, {
        doctorId: dto.doctorId,
        workDate: new Date(dto.workDate),
        workShift: dto.workShift,
        startTime: dto.startTime,
        endTime: dto.endTime,
      });

      const savedWorkingTime = await manager.save(workingTime);

      await this.generateSlotsFromWorkingTime(savedWorkingTime, centerId, manager);

      return savedWorkingTime;
    });
  }

  private async getCenterIdByDoctorId(doctorId: number, manager: EntityManager): Promise<number> {
    const result = await manager
      .createQueryBuilder()
      .select('u.CenterID', 'centerId')
      .from(DoctorEntity, 'd')
      .innerJoin(UserEntity, 'u', 'u.UserID = d.UserID')
      .where('d.DoctorID = :doctorId', { doctorId })
      .getRawOne();

    if (!result?.centerId) {
      throw new BadRequestException('Không tìm thấy center của bác sĩ');
    }

    return result.centerId;
  }

  private async generateSlotsFromWorkingTime(
    workingTime: DoctorWorkingTimeEntity,
    centerId: number,
    manager: EntityManager,
  ) {
    const setting = await manager.findOne(AppointmentSettingEntity, {
      where: { isActive: true },
    });

    if (!setting) {
      throw new BadRequestException('Chưa cấu hình thời lượng khám');
    }

    const duration = setting.slotDuration;

    const toMinutes = (time: string) => {
      const [h, m] = time.split(':').map(Number);
      return h * 60 + m;
    };

    const toTimeString = (minutes: number) => {
      const h = String(Math.floor(minutes / 60)).padStart(2, '0');
      const m = String(minutes % 60).padStart(2, '0');
      return `${h}:${m}`;
    };

    let startMin = toMinutes(workingTime.startTime);
    const endMin = toMinutes(workingTime.endTime);

    const slots: AppointmentSlotEntity[] = [];

    while (startMin + duration <= endMin) {
      slots.push(
        manager.create(AppointmentSlotEntity, {
          doctorId: workingTime.doctorId,
          centerId,
          workDate: workingTime.workDate.toISOString().split('T')[0],
          startTime: toTimeString(startMin),
          endTime: toTimeString(startMin + duration),
          status: AppointmentSlotStatus.AVAILABLE,
        }),
      );

      startMin += duration;
    }

    if (slots.length > 0) {
      await manager.save(slots);
    }
  }
}
