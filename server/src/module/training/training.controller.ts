import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { TrainingService } from './training.service';
import { ApiConsumes } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateTrainingCategoryDto } from 'src/module/training/dto/create-training-category.dto';
import { TrainingType } from 'src/module/training/entities/training-category.entity';
import { Public } from 'src/shared/decorators/customize';
import { UpdateTrainingCategoryDto } from 'src/module/training/dto/update-training-category.dto';

@Controller('training')
export class TrainingController {
  constructor(private readonly trainingService: TrainingService) {}

  @Post('create')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('image'))
  async create(@UploadedFile() file: Express.Multer.File, @Body() dto: CreateTrainingCategoryDto) {
    return this.trainingService.create(dto, file);
  }

  @Put('update/:id')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('image'))
  async update(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: UpdateTrainingCategoryDto,
  ) {
    return this.trainingService.update(id, dto, file);
  }

  @Public()
  @Get('get-list')
  getList(@Query('keyword') keyword?: string, @Query('trainingType') trainingType?: TrainingType) {
    return this.trainingService.getList({ keyword, trainingType });
  }

  @Public()
  @Get('get-by-id/:id')
  getById(@Param('id', ParseIntPipe) id: number) {
    return this.trainingService.getTrainingById(id);
  }

  @Delete('delete/:id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.trainingService.delete(id);
  }
}
