import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'tbl_Doctors' })
export class DoctorEntity {
  @PrimaryGeneratedColumn({ name: 'DoctorID' })
  doctorId: number;

  @Column({
    name: 'DoctorCode',
    type: 'nvarchar',
    length: 50,
    nullable: true,
  })
  doctorCode?: string;

  @Column({
    name: 'UserID',
    type: 'int',
  })
  userId: number;

  @CreateDateColumn({
    name: 'CreatedAt',
    type: 'datetime2',
    default: () => 'GETDATE()',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'UpdatedAt',
    type: 'datetime2',
    nullable: true,
  })
  updatedAt?: Date;
}
