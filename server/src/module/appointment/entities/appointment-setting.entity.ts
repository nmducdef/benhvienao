import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('tbl_AppointmentSettings')
export class AppointmentSettingEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  slotDuration: number;

  @Column({ type: 'bit', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'datetime' })
  createdAt: Date;
}
