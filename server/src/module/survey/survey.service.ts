import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SurveyEntity } from 'src/module/survey/entities/survey.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SurveyService {
  constructor(@InjectRepository(SurveyEntity) private readonly surveyRepo: Repository<SurveyEntity>) {}

  async getSurveys(parentCode?: string) {
    if (!parentCode) {
      return this.surveyRepo.find({
        where: {
          Parent_Code: '',
          hien_thi: 1,
        },
        order: { intOrder: 'ASC' },
      });
    }

    return this.surveyRepo.find({
      where: {
        Parent_Code: parentCode,
        hien_thi: 1,
      },
      order: { intOrder: 'ASC' },
    });
  }
}
