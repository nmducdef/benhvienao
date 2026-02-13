import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PatientEntity } from 'src/module/patient/entities/patient.entity';
import { PermissionModule } from 'src/module/permission/permission.module';
import { PatientController } from './patient.controller';
import { PatientService } from './patient.service';

@Module({
  imports: [TypeOrmModule.forFeature([PatientEntity]), PermissionModule],
  controllers: [PatientController],
  providers: [PatientService],
})
export class PatientModule {}
