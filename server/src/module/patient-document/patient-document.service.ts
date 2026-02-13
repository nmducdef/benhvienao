import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as fs from 'fs';
import * as path from 'path';
import { getRelativePath } from 'src/configuration/multer.config';
import { AddFilesToBatchDto } from 'src/module/patient-document/dto/add-files-to-batch.dto';
import { GetDocumentsByPatientDto } from 'src/module/patient-document/dto/get-document-by-patient.dto';
import { GetPatientsWithDocumentsDto } from 'src/module/patient-document/dto/get-patients-with-documents.dto';
import { UpdateBatchDto } from 'src/module/patient-document/dto/update-document.dto';
import { UploadDocumentDto } from 'src/module/patient-document/dto/upload-document.dto';
import { PatientDocumentEntity } from 'src/module/patient-document/entities/patient-document.entity';
import { PatientEntity } from 'src/module/patient/entities/patient.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PatientDocumentService {
  constructor(
    @InjectRepository(PatientDocumentEntity)
    private readonly documentRepository: Repository<PatientDocumentEntity>,
  ) {}

  async uploadMultipleDocuments(files: Express.Multer.File[], dto: UploadDocumentDto, user: string) {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const randomSuffix = Math.floor(Math.random() * 1000000)
      .toString()
      .padStart(6, '0');

    const batchId = `${dto.Patient_ID}_${year}${month}${day}_${hours}${minutes}${seconds}_${randomSuffix}`;
    const BASE_UPLOAD_PATH = process.env.UPLOAD_PATH || 'D:/NEURONLink/PatientDocuments';
    const batchDir = path.join(BASE_UPLOAD_PATH, String(year), `${month}${day}`, batchId);

    if (!fs.existsSync(batchDir)) {
      fs.mkdirSync(batchDir, { recursive: true });
    }

    const savedDocuments = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const oldFilePath = file.path;
      const fileIndex = String(i + 1).padStart(3, '0');
      const ext = path.extname(file.originalname);
      const baseName = path
        .basename(file.originalname, ext)
        .replace(/[^a-zA-Z0-9]/g, '_')
        .slice(0, 30);

      const newFileName = `${batchId}_${fileIndex}_${baseName}${ext}`;
      const newFilePath = path.join(batchDir, newFileName);

      fs.renameSync(oldFilePath, newFilePath);

      const relativePath = getRelativePath(newFilePath);

      const document = this.documentRepository.create({
        Patient_ID: dto.Patient_ID,
        CenterID: dto.CenterID,
        BatchID: batchId,
        DocumentType: dto.DocumentType,
        FileName: file.originalname,
        FilePath: relativePath,
        FileSize: file.size,
        FileExtension: ext,
        MimeType: file.mimetype,
        Title: dto.Title,
        Description: dto.Description,
        VisitDate: dto.VisitDate ? new Date(dto.VisitDate) : null,
        UploadedBy: String(user),
      });

      const saved = await this.documentRepository.save(document);
      savedDocuments.push(saved);
    }

    return {
      batchId,
      totalFiles: savedDocuments.length,
      documents: savedDocuments,
    };
  }

  async getDocumentsByPatient(dto: GetDocumentsByPatientDto) {
    const patientLimit = dto.PatientLimit || 10;
    const patientPage = dto.PatientPage || 1;
    const batchLimit = dto.BatchLimit || 10;
    const batchPage = dto.BatchPage || 1;

    const baseQuery = this.documentRepository
      .createQueryBuilder('doc')
      .leftJoinAndSelect('tbl_Patients', 'patient', 'patient.Patient_ID = doc.Patient_ID')
      .leftJoinAndSelect('tbl_Centers', 'center', 'center.CenterID = doc.CenterID')
      .where('doc.IsDeleted = :isDeleted', { isDeleted: false });

    if (dto.FromDate && dto.ToDate) {
      baseQuery.andWhere('doc.CreatedAt >= :fromDate', { fromDate: new Date(dto.FromDate) });
      const toDate = new Date(dto.ToDate);
      toDate.setHours(23, 59, 59, 999);
      baseQuery.andWhere('doc.CreatedAt <= :toDate', { toDate });
    } else if (dto.FromDate) {
      baseQuery.andWhere('doc.CreatedAt >= :fromDate', { fromDate: new Date(dto.FromDate) });
    } else if (dto.ToDate) {
      const toDate = new Date(dto.ToDate);
      toDate.setHours(23, 59, 59, 999);
      baseQuery.andWhere('doc.CreatedAt <= :toDate', { toDate });
    }

    const documents = await baseQuery
      .select([
        'doc.*',
        'patient.Patient_Name as Patient_Name',
        'patient.Telephone as Patient_Telephone',
        'patient.PID as Patient_PID',
        'center.CenterName as CenterName',
        'center.Address as CenterAddress',
      ])
      .getRawMany();

    // Nhóm theo Center -> Patient -> Batch
    const groupedByCenter = documents.reduce((acc, doc) => {
      const centerId = doc.CenterID || 'no_center';
      if (!acc[centerId]) {
        acc[centerId] = {
          CenterID: doc.CenterID,
          CenterName: doc.CenterName,
          CenterAddress: doc.CenterAddress,
          Patients: {},
        };
      }

      const patientId = doc.Patient_ID;
      if (!acc[centerId].Patients[patientId]) {
        acc[centerId].Patients[patientId] = {
          Patient_ID: doc.Patient_ID,
          Patient_Name: doc.Patient_Name,
          Patient_Telephone: doc.Patient_Telephone,
          Patient_PID: doc.Patient_PID,
          Batches: {},
        };
      }

      const batchId = doc.BatchID || 'no_batch';
      if (!acc[centerId].Patients[patientId].Batches[batchId]) {
        acc[centerId].Patients[patientId].Batches[batchId] = {
          BatchID: doc.BatchID,
          Patient_ID: doc.Patient_ID,
          CenterID: doc.CenterID,
          Title: doc.Title,
          Description: doc.Description,
          VisitDate: doc.VisitDate,
          CreatedAt: doc.CreatedAt,
          TotalFiles: 0,
          TotalSize: 0,
          Files: [],
        };
      }

      acc[centerId].Patients[patientId].Batches[batchId].TotalFiles++;
      acc[centerId].Patients[patientId].Batches[batchId].TotalSize += doc.FileSize || 0;
      acc[centerId].Patients[patientId].Batches[batchId].Files.push({
        Document_ID: doc.Document_ID,
        FileName: doc.FileName,
        FilePath: doc.FilePath,
        FileSize: doc.FileSize,
        FileExtension: doc.FileExtension,
        MimeType: doc.MimeType,
        DocumentType: doc.DocumentType,
      });

      return acc;
    }, {});

    // Xử lý phân trang cho từng center
    const result = Object.entries(groupedByCenter).map(([centerId, centerData]: [string, any]) => {
      const allPatients = Object.entries(centerData.Patients).map(([_patientId, patientData]: [string, any]) => {
        const allBatches = Object.values(patientData.Batches);

        // Phân trang batches - chỉ khi có Patient_ID và CenterID khớp
        let paginatedBatches = allBatches;
        let batchPagination = {
          CurrentPage: 1,
          TotalPages: 1,
          TotalBatches: allBatches.length,
          Limit: batchLimit,
        };

        if (dto.Patient_ID === patientData.Patient_ID && dto.CenterID === Number(centerId)) {
          const batchSkip = (batchPage - 1) * batchLimit;
          paginatedBatches = allBatches.slice(batchSkip, batchSkip + batchLimit);
          batchPagination = {
            CurrentPage: batchPage,
            TotalPages: Math.ceil(allBatches.length / batchLimit),
            TotalBatches: allBatches.length,
            Limit: batchLimit,
          };
        } else {
          // Mặc định lấy 10 batches đầu tiên
          paginatedBatches = allBatches.slice(0, batchLimit);
          batchPagination = {
            CurrentPage: 1,
            TotalPages: Math.ceil(allBatches.length / batchLimit),
            TotalBatches: allBatches.length,
            Limit: batchLimit,
          };
        }

        return {
          Patient_ID: patientData.Patient_ID,
          Patient_Name: patientData.Patient_Name,
          Patient_Telephone: patientData.Patient_Telephone,
          Patient_PID: patientData.Patient_PID,
          BatchPagination: batchPagination,
          Batches: paginatedBatches,
        };
      });

      // Phân trang patients - chỉ khi CenterID khớp
      let paginatedPatients = allPatients;
      let patientPagination = {
        CurrentPage: 1,
        TotalPages: 1,
        TotalPatients: allPatients.length,
        Limit: patientLimit,
      };

      if (dto.CenterID === Number(centerId)) {
        const patientSkip = (patientPage - 1) * patientLimit;
        paginatedPatients = allPatients.slice(patientSkip, patientSkip + patientLimit);
        patientPagination = {
          CurrentPage: patientPage,
          TotalPages: Math.ceil(allPatients.length / patientLimit),
          TotalPatients: allPatients.length,
          Limit: patientLimit,
        };
      } else {
        // Mặc định lấy 10 patients đầu tiên
        paginatedPatients = allPatients.slice(0, patientLimit);
        patientPagination = {
          CurrentPage: 1,
          TotalPages: Math.ceil(allPatients.length / patientLimit),
          TotalPatients: allPatients.length,
          Limit: patientLimit,
        };
      }

      return {
        CenterID: Number(centerId),
        CenterName: centerData.CenterName,
        CenterAddress: centerData.CenterAddress,
        PatientPagination: patientPagination,
        Patients: paginatedPatients,
      };
    });

    return result;
  }

  async updateBatch(batchId: string, dto: UpdateBatchDto, user: string) {
    const documents = await this.documentRepository.find({
      where: {
        BatchID: batchId,
        IsDeleted: false,
      },
    });

    if (!documents || documents.length === 0) {
      throw new NotFoundException(`Batch with ID "${batchId}" not found`);
    }

    const hasUpdate = dto.Title !== undefined || dto.Description !== undefined || dto.VisitDate !== undefined;

    if (!hasUpdate) {
      throw new BadRequestException('No fields to update');
    }

    for (const doc of documents) {
      if (dto.Title !== undefined) {
        doc.Title = dto.Title;
      }

      if (dto.Description !== undefined) {
        doc.Description = dto.Description;
      }

      if (dto.VisitDate !== undefined) {
        doc.VisitDate = dto.VisitDate ? new Date(dto.VisitDate) : null;
      }

      doc.UploadedBy = user;

      await this.documentRepository.save(doc);
    }

    const updatedDocuments = await this.documentRepository.find({
      where: {
        BatchID: batchId,
        IsDeleted: false,
      },
      order: { Document_ID: 'ASC' },
    });

    return {
      message: 'Batch updated successfully',
      batchId,
      totalUpdated: updatedDocuments.length,
      updatedBy: user,
      documents: updatedDocuments,
    };
  }

  async addFilesToBatch(batchId: string, files: Express.Multer.File[], user: string) {
    const existingDocs = await this.documentRepository.find({
      where: { BatchID: batchId, IsDeleted: false },
      take: 1,
    });

    if (!existingDocs.length) {
      throw new NotFoundException(`Batch with ID "${batchId}" not found`);
    }

    const firstDoc = existingDocs[0];
    const BASE_UPLOAD_PATH = process.env.UPLOAD_PATH || 'D:/NEURONLink/PatientDocuments';

    const batchDir = this.getBatchDirectory(firstDoc.FilePath, batchId);

    if (!fs.existsSync(batchDir)) {
      fs.mkdirSync(batchDir, { recursive: true });
    }

    const maxIndex = await this.getMaxFileIndex(batchId);

    const newDocuments = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      if (!file?.path) {
        throw new BadRequestException(`Invalid file at index ${i}`);
      }

      const fileIndex = String(maxIndex + i + 1).padStart(3, '0');
      const ext = path.extname(file.originalname);
      const baseName = path
        .basename(file.originalname, ext)
        .replace(/[^a-zA-Z0-9]/g, '_')
        .slice(0, 30);

      const newFileName = `${batchId}_${fileIndex}_${baseName}${ext}`;
      const newFilePath = path.join(batchDir, newFileName);

      if (!fs.existsSync(file.path)) {
        throw new BadRequestException(`Temp file does not exist: ${file.path}`);
      }

      fs.renameSync(file.path, newFilePath);
      const relativePath = getRelativePath(newFilePath);

      const document = this.documentRepository.create({
        Patient_ID: firstDoc.Patient_ID,
        CenterID: firstDoc.CenterID,
        BatchID: batchId,
        DocumentType: firstDoc.DocumentType,
        Title: firstDoc.Title,
        Description: firstDoc.Description,
        VisitDate: firstDoc.VisitDate,
        FileName: file.originalname,
        FilePath: relativePath,
        FileSize: file.size,
        FileExtension: ext,
        MimeType: file.mimetype,
        UploadedBy: user,
      });

      const saved = await this.documentRepository.save(document);
      newDocuments.push(saved);
    }

    return {
      message: 'Files added successfully',
      batchId,
      filesAdded: newDocuments.length,
      documents: newDocuments,
    };
  }

  private getBatchDirectory(firstDocPath: string, batchId: string): string {
    const BASE_UPLOAD_PATH = process.env.UPLOAD_PATH || 'D:/NEURONLink/PatientDocuments';
    const pathParts = firstDocPath.split(/[\\/]/);
    const yearIndex = pathParts.findIndex((part) => part.length === 4 && /^\d{4}$/.test(part));

    if (yearIndex !== -1 && pathParts[yearIndex + 1] && pathParts[yearIndex + 2]) {
      const year = pathParts[yearIndex];
      const monthDay = pathParts[yearIndex + 1];
      return path.join(BASE_UPLOAD_PATH, year, monthDay, batchId);
    }

    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return path.join(BASE_UPLOAD_PATH, String(year), `${month}${day}`, batchId);
  }

  private async getMaxFileIndex(batchId: string): Promise<number> {
    const allDocs = await this.documentRepository.find({
      where: { BatchID: batchId },
    });

    let maxIndex = 0;
    for (const doc of allDocs) {
      const fileName = path.basename(doc.FilePath);
      const match = fileName.match(/_(\d{3})_/);
      if (match) {
        const index = parseInt(match[1], 10);
        if (index > maxIndex) maxIndex = index;
      }
    }
    return maxIndex;
  }

  async deleteFile(documentId: number, user: string) {
    const document = await this.documentRepository.findOne({
      where: {
        Document_ID: documentId,
        IsDeleted: false,
      },
    });

    if (!document) {
      throw new NotFoundException(`Document with ID ${documentId} not found`);
    }

    console.log('Attempting to delete file:', document.FilePath);

    if (fs.existsSync(document.FilePath)) {
      try {
        fs.unlinkSync(document.FilePath);
        console.log('✅ File deleted successfully:', document.FilePath);
      } catch (error) {
        console.error('❌ Error deleting file:', error);
        throw new BadRequestException(`Failed to delete file: ${error.message}`);
      }
    } else {
      console.warn('⚠️ File not found on disk:', document.FilePath);
    }

    document.IsDeleted = true;
    document.UploadedBy = user;
    await this.documentRepository.save(document);

    return {
      message: 'File deleted successfully',
      Document_ID: documentId,
      FileName: document.FileName,
      FilePath: document.FilePath,
      BatchID: document.BatchID,
    };
  }

  async getPatientsWithDocuments(dto: GetPatientsWithDocumentsDto) {
    const page = dto.Page || 1;
    const limit = dto.Limit || 10;

    const qb = this.documentRepository
      .createQueryBuilder('doc')
      .leftJoin(PatientEntity, 'patient', 'patient.Patient_ID = doc.Patient_ID')
      .leftJoin('tbl_Centers', 'center', 'center.CenterID = doc.CenterID')
      .where('doc.IsDeleted = :isDeleted', { isDeleted: false });

    if (dto.CenterID) {
      qb.andWhere('doc.CenterID = :centerId', { centerId: dto.CenterID });
    }

    if (dto.PatientName) {
      qb.andWhere('patient.Patient_Name LIKE :patientName', {
        patientName: `%${dto.PatientName}%`,
      });
    }

    if (dto.FromDate) {
      qb.andWhere('doc.CreatedAt >= :fromDate', {
        fromDate: new Date(dto.FromDate),
      });
    }

    if (dto.ToDate) {
      const toDate = new Date(dto.ToDate);
      toDate.setHours(23, 59, 59, 999);
      qb.andWhere('doc.CreatedAt <= :toDate', { toDate });
    }

    const rows = await qb
      .select([
        'doc.Document_ID AS Document_ID',
        'doc.Patient_ID AS Patient_ID',
        'doc.CenterID AS CenterID',
        'doc.BatchID AS BatchID',
        'doc.Title AS Title',
        'doc.Description AS Description',
        'doc.VisitDate AS VisitDate',
        'doc.CreatedAt AS CreatedAt',
        'doc.UpdatedAt AS UpdatedAt',
        'doc.FileName AS FileName',
        'doc.FilePath AS FilePath',
        'doc.FileSize AS FileSize',
        'doc.FileExtension AS FileExtension',
        'doc.MimeType AS MimeType',
        'doc.DocumentType AS DocumentType',
        'patient.Patient_Name AS Patient_Name',
        'patient.Telephone AS Patient_Telephone',
        'patient.PID AS Patient_PID',
        'patient.DOB AS Patient_DOB',
        'patient.YEAR_BIRTH AS Patient_Year_Birth',
        'patient.Sex AS Patient_Sex',
        'center.CenterName AS CenterName',
      ])
      .getRawMany();

    const grouped = rows.reduce((acc, row: any) => {
      const patientId = row.Patient_ID;

      if (!acc[patientId]) {
        acc[patientId] = {
          Patient_ID: patientId,
          Patient_Name: row.Patient_Name,
          Patient_Telephone: row.Patient_Telephone,
          Patient_PID: row.Patient_PID,
          DOB: row.Patient_DOB,
          YEAR_BIRTH: row.Patient_Year_Birth,
          Sex: row.Patient_Sex,
          CenterID: row.CenterID,
          CenterName: row.CenterName,
          Batches: {},
        };
      }

      const batchId = row.BatchID;

      if (!acc[patientId].Batches[batchId]) {
        acc[patientId].Batches[batchId] = {
          BatchID: batchId,
          Title: row.Title,
          Description: row.Description,
          VisitDate: row.VisitDate,
          CreatedAt: row.CreatedAt,
          UpdatedAt: row.UpdatedAt,
          TotalFiles: 0,
          TotalSize: 0,
          Files: [],
        };
      }

      acc[patientId].Batches[batchId].TotalFiles++;
      acc[patientId].Batches[batchId].TotalSize += row.FileSize || 0;

      acc[patientId].Batches[batchId].Files.push({
        Document_ID: row.Document_ID,
        FileName: row.FileName,
        FilePath: row.FilePath,
        FileSize: row.FileSize,
        FileExtension: row.FileExtension,
        MimeType: row.MimeType,
        DocumentType: row.DocumentType,
      });

      return acc;
    }, {});

    const patients = Object.values(grouped).map((p: any) => ({
      ...p,
      Batches: Object.values(p.Batches),
      TotalBatches: Object.keys(p.Batches).length,
    }));

    const totalPatients = patients.length;
    const totalPages = Math.ceil(totalPatients / limit);
    const skip = (page - 1) * limit;

    return {
      Pagination: {
        CurrentPage: page,
        Limit: limit,
        TotalPages: totalPages,
        TotalPatients: totalPatients,
      },
      Patients: patients.slice(skip, skip + limit),
    };
  }
}
