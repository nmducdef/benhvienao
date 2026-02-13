import { Module } from '@nestjs/common';
import { AppointmentService } from './appointment.service';
import { AppointmentController } from './appointment.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppointmentSlotEntity } from 'src/module/appointment/entities/appointment-slot.entity';
import { AppointmentSettingEntity } from 'src/module/appointment/entities/appointment-setting.entity';
import { AppointmentEntity } from 'src/module/appointment/entities/appointment.entity';
import { PatientEntity } from 'src/module/patient/entities/patient.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([AppointmentSlotEntity, AppointmentSettingEntity, AppointmentEntity, PatientEntity]),
  ],
  controllers: [AppointmentController],
  providers: [AppointmentService],
})
export class AppointmentModule {}
