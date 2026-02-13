import { IsEnum } from 'class-validator';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity({ name: 'tbl_DoctorWorkingTime' })
export class DoctorWorkingTimeEntity {
  @PrimaryGeneratedColumn({ name: 'WorkingTimeID' })
  workingTimeId: number;

  @Column({ name: 'DoctorID', type: 'int' })
  doctorId: number;

  @Column({ name: 'WorkDate', type: 'date' })
  workDate: Date;

  @Column({ name: 'WorkShift', type: 'varchar', length: 20 })
  workShift: string;

  @Column({ name: 'StartTime', type: 'time' })
  startTime: string;

  @Column({ name: 'EndTime', type: 'time' })
  endTime: string;

  @Column({ name: 'IsActive', type: 'bit', default: () => '1' })
  isActive: boolean;

  @CreateDateColumn({ name: 'CreatedAt', type: 'datetime2', default: () => 'GETDATE()' })
  createdAt: Date;
}
