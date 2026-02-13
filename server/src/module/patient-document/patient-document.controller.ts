import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  Req,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { multerConfig } from 'src/configuration/multer.config';
import { GetDocumentsByPatientDto } from 'src/module/patient-document/dto/get-document-by-patient.dto';
import { UpdateBatchDto } from 'src/module/patient-document/dto/update-document.dto';
import { UploadDocumentDto } from 'src/module/patient-document/dto/upload-document.dto';
import { PatientDocumentService } from './patient-document.service';
import { AddFilesToBatchDto } from 'src/module/patient-document/dto/add-files-to-batch.dto';
import { GetPatientsWithDocumentsDto } from 'src/module/patient-document/dto/get-patients-with-documents.dto';

@ApiTags('Hồ sơ bệnh án người bệnh')
@Controller('patient-document')
export class PatientDocumentController {
  constructor(private readonly patientDocumentService: PatientDocumentService) {}

  @Post('upload-multiple')
  @ApiOperation({ summary: 'Upload nhiều file hồ sơ bệnh án cùng lúc' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        files: {
          type: 'array',
          items: { type: 'string', format: 'binary' },
        },
        Patient_ID: { type: 'number' },
        CenterID: { type: 'number' },
        DocumentType: { type: 'string' },
        Title: { type: 'string' },
        Description: { type: 'string' },
        VisitDate: { type: 'string', format: 'date' },
      },
      required: ['files', 'Patient_ID'],
    },
  })
  @UseInterceptors(FilesInterceptor('files', 20, multerConfig))
  async uploadMultipleDocuments(
    @UploadedFiles() files: Express.Multer.File[],
    @Body() dto: UploadDocumentDto,
    @Req() req: any,
  ) {
    if (!files || files.length === 0) {
      throw new BadRequestException('At least one file is required');
    }

    return await this.patientDocumentService.uploadMultipleDocuments(files, dto, req.user.sub);
  }

  @Get('by-patient')
  @ApiOperation({ summary: 'Lấy hồ sơ bệnh án theo bệnh nhân' })
  async getDocumentsByPatient(@Query() dto: GetDocumentsByPatientDto) {
    return await this.patientDocumentService.getDocumentsByPatient(dto);
  }

  @Put('update-batch/:batchId')
  @ApiOperation({ summary: 'Cập nhật metadata của lô bệnh án' })
  async updateBatch(@Param('batchId') batchId: string, @Body() dto: UpdateBatchDto, @Req() req: any) {
    const user = String(req.user?.sub || 'system');
    return this.patientDocumentService.updateBatch(batchId, dto, user);
  }

  @Post('add-files-to-batch/:batchId')
  @ApiOperation({ summary: 'Thêm files mới vào batch hiện có' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        files: {
          type: 'array',
          items: { type: 'string', format: 'binary' },
        },
        FilesMetadata: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              DocumentType: { type: 'string', example: 'X-Ray' },
              Title: { type: 'string', example: 'Phim X-quang ngực' },
              Description: { type: 'string', example: 'Chụp ngày 15/01/2026' },
            },
            required: ['DocumentType'],
          },
        },
      },
      required: ['files', 'FilesMetadata'],
    },
  })
  @UseInterceptors(FilesInterceptor('files', 20, multerConfig))
  async addFilesToBatch(
    @Param('batchId') batchId: string,
    @UploadedFiles() files: Express.Multer.File[],
    @Req() req: any,
  ) {
    if (!files || files.length === 0) {
      throw new BadRequestException('At least one file is required');
    }

    const user = String(req.user?.sub || 'system');
    return this.patientDocumentService.addFilesToBatch(batchId, files, user);
  }

  @Delete('delete-file/:documentId')
  @ApiOperation({ summary: 'Xóa 1 file theo Document_ID' })
  async deleteFile(@Param('documentId', ParseIntPipe) documentId: number, @Req() req: any) {
    const user = String(req.user?.sub || 'system');
    return this.patientDocumentService.deleteFile(documentId, user);
  }

  @Get('patients-with-documents')
  @ApiOperation({ summary: 'Lấy danh sách bệnh nhân kèm hồ sơ bệnh án' })
  async getPatientsWithDocuments(@Query() dto: GetPatientsWithDocumentsDto) {
    return this.patientDocumentService.getPatientsWithDocuments(dto);
  }
}
