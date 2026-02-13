import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PatientDocumentEntity } from 'src/module/patient-document/entities/patient-document.entity';
import { PatientDocumentController } from './patient-document.controller';
import { PatientDocumentService } from './patient-document.service';

@Module({
  imports: [TypeOrmModule.forFeature([PatientDocumentEntity])],
  controllers: [PatientDocumentController],
  providers: [PatientDocumentService],
})
export class PatientDocumentModule {}
