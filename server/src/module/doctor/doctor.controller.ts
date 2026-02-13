import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateDoctorDto } from 'src/module/doctor/dto/create-doctor.dto';
import { GetDoctorListDto } from 'src/module/doctor/dto/query-doctor.dto';
import { DoctorService } from './doctor.service';
import { GetAllDoctorsDto } from 'src/module/doctor/dto/get-all-doctor.dto';
import { GetDoctorsByCenterDto } from 'src/module/doctor/dto/get-all-doctor-by-center.dto';
import { UpdateDoctorDto } from 'src/module/doctor/dto/update-doctor.dto';

@ApiTags('Bác sĩ')
@Controller('doctor')
export class DoctorController {
  constructor(private readonly doctorService: DoctorService) {}

  @Post('create')
  async createDoctor(@Body() dto: CreateDoctorDto) {
    return this.doctorService.createDoctor(dto);
  }

  @Post('get-list')
  async getDoctorList(@Body() dto: GetDoctorListDto) {
    return this.doctorService.getDoctorList(dto);
  }

  @Get('get-all')
  async getAllDoctors(@Query() query: GetAllDoctorsDto) {
    return this.doctorService.getAllDoctors(query);
  }

  @Get('get-by-center')
  async getDoctorsByCenter(@Query() query: GetDoctorsByCenterDto) {
    return this.doctorService.getDoctorsByCenter(query);
  }

  @Put('update/:id')
  updateDoctor(@Param('id') doctorId: number, @Body() dto: UpdateDoctorDto) {
    return this.doctorService.updateDoctor(doctorId, dto);
  }

  @Get('detail/:id')
  getDoctorById(@Param('id') id: number) {
    return this.doctorService.getDoctorById(id);
  }

  @Delete('delete/:id')
  deleteDoctor(@Param('id', ParseIntPipe) doctorId: number) {
    return this.doctorService.deleteDoctor(doctorId);
  }
}
