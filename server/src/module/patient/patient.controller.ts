import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query, Req, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { CreatePatientDto } from 'src/module/patient/dto/create-patient.dto';
import { QueryPatientDto } from 'src/module/patient/dto/query-patient.dto';
import { UpdatePatientDto } from 'src/module/patient/dto/update-patient.dto';
import { Permission } from 'src/shared/decorators/permission.decorator';
import { PermissionGuard } from 'src/shared/guards/permission.guard';
import { PatientService } from './patient.service';

@ApiTags('Người bệnh')
@Controller('patient')
export class PatientController {
  constructor(private readonly patientService: PatientService) {}

  @Post('create')
  //   @UseGuards(PermissionGuard)
  //   @Permission('PATIENT.CREATE')
  createPatient(@Body() request: CreatePatientDto, @Req() req: any) {
    return this.patientService.createPatient(request, req.user.sub);
  }

  @Get('get-list')
  @UseGuards(PermissionGuard)
  @Permission('PATIENT.VIEW')
  @ApiOperation({ summary: 'Lấy danh sách bệnh nhân' })
  async getListPatient(@Query() query: QueryPatientDto) {
    return await this.patientService.getListPatient(query);
  }

  @Get('detail/:id')
  @UseGuards(PermissionGuard)
  @Permission('PATIENT.VIEW')
  @ApiOperation({ summary: 'Lấy thông tin chi tiết bệnh nhân theo ID' })
  @ApiParam({ name: 'id', example: 123, description: 'Patient ID' })
  async getPatientById(@Param('id', ParseIntPipe) id: number) {
    return await this.patientService.getPatientById(id);
  }

  @UseGuards(PermissionGuard)
  @Permission('PATIENT.UPDATE')
  @Put('update/:id')
  @ApiOperation({ summary: 'Cập nhật thông tin bệnh nhân' })
  @ApiParam({ name: 'id', example: 123 })
  updatePatient(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePatientDto, @Req() req: any) {
    return this.patientService.updatePatient(id, dto, req.user.UserID);
  }

  @UseGuards(PermissionGuard)
  @Permission('PATIENT.DELETE')
  @Delete('delete/:id')
  @ApiOperation({ summary: 'Ẩn bệnh nhân (Status_Display = false)' })
  @ApiParam({ name: 'id', example: 123 })
  deletePatient(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.patientService.deletePatient(id, req.user.UserID);
  }

  @Get('by-center/:centerId')
  @ApiOperation({ summary: 'Lấy danh sách bệnh nhân theo viện' })
  async getPatientsByCenter(@Param('centerId', ParseIntPipe) centerId: number, @Query() query: QueryPatientDto) {
    return this.patientService.getPatientsByCenter(centerId, query);
  }
}
