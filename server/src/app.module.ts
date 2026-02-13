import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ServeStaticModule } from '@nestjs/serve-static';
import { TypeOrmModule } from '@nestjs/typeorm';
import databaseConfig from 'src/configuration/database.config';
import { AuthModule } from 'src/module/auth/auth.module';
import { CenterModule } from 'src/module/center/center.module';
import { CommandModule } from 'src/module/command/command.module';
import { DoctorModule } from 'src/module/doctor/doctor.module';
import { FunctionModule } from 'src/module/function/function.module';
import { PatientDocumentModule } from 'src/module/patient-document/patient-document.module';
import { PatientModule } from 'src/module/patient/patient.module';
import { PermissionModule } from 'src/module/permission/permission.module';
import { RoleModule } from 'src/module/role/role.module';
import { SurveyModule } from 'src/module/survey/survey.module';
import { UserModule } from 'src/module/user/user.module';
import { TransformInterceptor } from 'src/shared/core/transform.interceptor';
import { AccessTokenGuard } from 'src/shared/guards/access-token.guard';
import { PermissionGuard } from 'src/shared/guards/permission.guard';
import { SharedModule } from 'src/shared/shared.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DoctorWorkingtimeModule } from 'src/module/doctor-workingtime/doctor-workingtime.module';
import { AppointmentModule } from 'src/module/appointment/appointment.module';
import { AssessmentModule } from 'src/module/assessment/assessment.module';
import { TrainingModule } from 'src/module/training/training.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [databaseConfig] }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => config.get('database'),
    }),
    ServeStaticModule.forRoot({
      rootPath: 'D:/NEURONLink/PatientDocuments',
      serveRoot: '/NEURONLink/PatientDocuments',
    }),
    SharedModule,
    AuthModule,
    UserModule,
    CenterModule,
    RoleModule,
    FunctionModule,
    PermissionModule,
    CommandModule,
    PatientModule,
    SurveyModule,
    PatientDocumentModule,
    DoctorModule,
    DoctorWorkingtimeModule,
    AppointmentModule,
    AssessmentModule,
    TrainingModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    { provide: APP_INTERCEPTOR, useClass: TransformInterceptor },
    { provide: APP_GUARD, useClass: AccessTokenGuard },
    { provide: APP_GUARD, useClass: PermissionGuard },
  ],
})
export class AppModule {}
