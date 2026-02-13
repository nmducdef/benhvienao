import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

export enum AppointmentSlotStatus {
  AVAILABLE = 'AVAILABLE',
  BOOKED = 'BOOKED',
}

@Entity('tbl_AppointmentSlots')
export class AppointmentSlotEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  doctorId: number;

  @Column()
  centerId: number;

  @Column({ type: 'date' })
  workDate: string;

  @Column({ type: 'time' })
  startTime: string;

  @Column({ type: 'time' })
  endTime: string;

  @Column({
    type: 'varchar',
    length: 20,
    default: AppointmentSlotStatus.AVAILABLE,
  })
  status: AppointmentSlotStatus;

  @Column({ nullable: true })
  lockedBy: number | null;

  @Column({ type: 'datetime', nullable: true })
  lockedAt: Date | null;

  @CreateDateColumn({ type: 'datetime' })
  createdAt: Date;
}
