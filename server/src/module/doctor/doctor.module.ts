import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DoctorEntity } from 'src/module/doctor/entities/doctor.entity';
import { UserEntity } from 'src/module/user/entities/user.entity';
import { DoctorController } from './doctor.controller';
import { DoctorService } from './doctor.service';
import { CenterEntity } from 'src/module/center/entities/center.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DoctorEntity, UserEntity, CenterEntity])],
  controllers: [DoctorController],
  providers: [DoctorService],
})
export class DoctorModule {}
