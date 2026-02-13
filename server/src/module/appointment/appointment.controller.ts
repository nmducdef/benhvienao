import { Body, Controller, Get, Post, Query, Req } from '@nestjs/common';
import { AppointmentService } from './appointment.service';
import { CreateAppointmentSettingDto } from 'src/module/appointment/dto/create-appointment-setting.dto';
import { Public } from 'src/shared/decorators/customize';
import { GetAppointmentSlotsDto } from 'src/module/appointment/dto/get-appointment-slots.dto';
import { GetAppointmentSlotsByMonthDto } from 'src/module/appointment/dto/get-appointment-slot-by-month';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateAppointmentDto } from 'src/module/appointment/dto/create-appointment.dto';
import { GetAppointmentSlotDetailDto } from 'src/module/appointment/dto/get-appointment-slot-detail.dto';

@ApiTags('Appointment')
@Controller('appointment')
export class AppointmentController {
  constructor(private readonly appointmentService: AppointmentService) {}

  @Public()
  @Post('appointment-setting/setup')
  create(@Body() dto: CreateAppointmentSettingDto) {
    return this.appointmentService.createOrUpdateAppointmentSetting(dto);
  }

  @Public()
  @Get('slots')
  getAvailableSlots(@Query() dto: GetAppointmentSlotsDto) {
    return this.appointmentService.getAvailableSlots(dto);
  }

  @Public()
  @Get('slots/by-month')
  async getAppointmentSlotsByMonth(@Query() dto: GetAppointmentSlotsByMonthDto) {
    return this.appointmentService.getAppointmentSlotsByMonth(dto);
  }

  @Public()
  @Get('slot/detail')
  @ApiOperation({ summary: 'Lấy chi tiết slot khám' })
  async getSlotDetail(@Query() dto: GetAppointmentSlotDetailDto) {
    return this.appointmentService.getAppointmentSlotDetail(dto.slotId);
  }

  @Post('booking')
  @ApiOperation({ summary: 'Tạo lịch hẹn khám' })
  async createAppointment(@Body() dto: CreateAppointmentDto, @Req() req: any) {
    console.log('=== CONTROLLER RECEIVED ===');
    console.log('DTO:', JSON.stringify(dto, null, 2));
    console.log('User:', req.user);

    return this.appointmentService.createAppointment(dto, req.user.sub);
  }
}
