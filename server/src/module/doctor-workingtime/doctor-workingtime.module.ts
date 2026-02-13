import { Module } from '@nestjs/common';
import { DoctorWorkingtimeService } from './doctor-workingtime.service';
import { DoctorWorkingtimeController } from './doctor-workingtime.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DoctorWorkingTimeEntity } from 'src/module/doctor-workingtime/entities/doctor-workingtime.entity';
import { AppointmentSettingEntity } from 'src/module/appointment/entities/appointment-setting.entity';
import { AppointmentSlotEntity } from 'src/module/appointment/entities/appointment-slot.entity';
import { UserEntity } from 'src/module/user/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([DoctorWorkingTimeEntity, AppointmentSlotEntity, AppointmentSettingEntity, UserEntity]),
  ],
  controllers: [DoctorWorkingtimeController],
  providers: [DoctorWorkingtimeService],
})
export class DoctorWorkingtimeModule {}
