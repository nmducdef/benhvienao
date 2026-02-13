import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { CreateCenterDto } from 'src/module/center/dto/create-center.dto';
import { QueryCenterDto } from 'src/module/center/dto/query-center.dto';
import { UpdateCenterDto } from 'src/module/center/dto/update-center.dto';
import { Permission } from 'src/shared/decorators/permission.decorator';
import { PermissionGuard } from 'src/shared/guards/permission.guard';
import { CenterService } from './center.service';

@ApiTags('Trung tâm')
@ApiBearerAuth('JWT-auth')
@Controller('center')
export class CenterController {
  constructor(private readonly centerService: CenterService) {}

  @Post('create')
  create(@Body() dto: CreateCenterDto) {
    return this.centerService.createCenter(dto);
  }

  @UseGuards(PermissionGuard)
  @Permission('CENTER.VIEW')
  @Get('get-list')
  async getCenters(@Query() query: QueryCenterDto) {
    return await this.centerService.getCenters(query);
  }

  @UseGuards(PermissionGuard)
  @Permission('CENTER.VIEW')
  @Get('get-detail/:id')
  @ApiOperation({ summary: 'Lấy chi tiết trung tâm theo ID' })
  @ApiParam({ name: 'id', example: 1, description: 'ID của trung tâm' })
  async getCenterById(@Param('id', ParseIntPipe) id: number) {
    return await this.centerService.getCenterById(id);
  }

  @UseGuards(PermissionGuard)
  @Permission('CENTER.UPDATE')
  @Put('update/:id')
  @ApiOperation({ summary: 'Cập nhật trung tâm' })
  @ApiParam({ name: 'id', example: 1 })
  updateCenter(@Param('id') id: number, @Body() dto: UpdateCenterDto) {
    return this.centerService.updateCenter(id, dto);
  }

  @UseGuards(PermissionGuard)
  @Permission('CENTER.DELETE')
  @Delete('delete/:id')
  @ApiOperation({ summary: 'Ngừng hoạt động trung tâm (INACTIVE)' })
  @ApiParam({ name: 'id', example: 1 })
  deleteCenter(@Param('id') id: number) {
    return this.centerService.deleteCenter(id);
  }
}
