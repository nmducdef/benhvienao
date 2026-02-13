import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Public } from 'src/shared/decorators/customize';
import { SurveyService } from './survey.service';

@ApiTags('Surveys')
@Controller('survey')
export class SurveyController {
  constructor(private readonly surveyService: SurveyService) {}

  @Public()
  @Get()
  getSurveys(@Query('parentCode') parentCode?: string) {
    return this.surveyService.getSurveys(parentCode);
  }
}
