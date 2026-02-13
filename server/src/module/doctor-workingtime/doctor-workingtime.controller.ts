import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { DoctorWorkingtimeService } from './doctor-workingtime.service';
import { CreateDoctorWorkingTimeDto } from 'src/module/doctor-workingtime/dto/create-doctor-working-time.dto';
import { GetDoctorScheduleDto } from 'src/module/doctor-workingtime/dto/get-schedule-doctor.dto';

@Controller('doctor-workingtime')
export class DoctorWorkingtimeController {
  constructor(private readonly doctorWorkingtimeService: DoctorWorkingtimeService) {}

  @Post('register-schedule')
  async create(@Body() dto: CreateDoctorWorkingTimeDto) {
    return this.doctorWorkingtimeService.createWorkingTime(dto);
  }

  @Get('list-schedule')
  async getDoctorSchedule(@Query() dto: GetDoctorScheduleDto) {
    return this.doctorWorkingtimeService.getDoctorSchedule(dto);
  }
}
