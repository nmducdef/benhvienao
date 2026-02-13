import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

export enum AppointmentStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CHECKED_IN = 'CHECKED_IN',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  NO_SHOW = 'NO_SHOW',
}

export enum PatientType {
  EXISTING = 'EXISTING',
  NEW = 'NEW',
}

@Entity('tbl_Appointments')
export class AppointmentEntity {
  @PrimaryGeneratedColumn()
  appointmentId: number;

  @Column()
  slotId: number;

  @Column({ type: 'decimal', precision: 18, scale: 0, nullable: true })
  patientId: number | null;

  @Column({ type: 'nvarchar', length: 255 })
  fullName: string;

  @Column({ type: 'nvarchar', length: 20 })
  phone: string;

  @Column({ type: 'nvarchar', length: 100, nullable: true })
  email: string | null;

  @Column({ type: 'date', nullable: true })
  dateOfBirth: Date | null;

  @Column({ type: 'bit', default: true })
  gender: boolean;

  @Column({ type: 'nvarchar', length: 255, nullable: true })
  address: string | null;

  @Column({ type: 'nvarchar', length: 50, nullable: true })
  identityCard: string | null;

  @Column({ type: 'nvarchar', length: 'MAX', nullable: true })
  reason: string | null;

  @Column({ type: 'nvarchar', length: 'MAX', nullable: true })
  symptoms: string | null;

  @Column({ type: 'nvarchar', length: 'MAX', nullable: true })
  notes: string | null;

  @Column({
    type: 'nvarchar',
    length: 20,
    default: AppointmentStatus.PENDING,
  })
  status: AppointmentStatus;

  @Column({
    type: 'nvarchar',
    length: 20,
    default: PatientType.NEW,
  })
  patientType: PatientType;

  @Column({ nullable: true })
  bookedBy: number | null;

  @Column({ type: 'datetime2', precision: 7, default: () => 'GETDATE()' })
  bookedAt: Date;

  @Column({ type: 'datetime2', precision: 7, nullable: true })
  confirmedAt: Date | null;

  @Column({ type: 'datetime2', precision: 7, nullable: true })
  cancelledAt: Date | null;

  @Column({ type: 'nvarchar', length: 'MAX', nullable: true })
  cancellationReason: string | null;

  @CreateDateColumn({ type: 'datetime2', precision: 7 })
  createdAt: Date;

  @UpdateDateColumn({ type: 'datetime2', precision: 7, nullable: true })
  updatedAt: Date | null;
}
