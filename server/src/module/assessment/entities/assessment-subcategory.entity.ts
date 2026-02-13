import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('tbl_AssessmentSubcategories')
export class AssessmentSubcategoryEntity {
  @PrimaryGeneratedColumn({ name: 'SubcategoryID' })
  subcategoryId: number;

  @Column({ name: 'CategoryID', type: 'int' })
  categoryId: number;

  @Column({ name: 'SubcategoryName', type: 'nvarchar', length: 100 })
  subcategoryName: string;

  @Column({ name: 'SubcategoryNameEn', type: 'nvarchar', length: 100, nullable: true })
  subcategoryNameEn: string;

  @Column({ name: 'Description', type: 'nvarchar', length: 'MAX', nullable: true })
  description: string;

  @Column({ name: 'MeasurementUnit', type: 'nvarchar', length: 50, nullable: true })
  measurementUnit: string;

  @Column({ name: 'DisplayOrder', type: 'int', nullable: true })
  displayOrder: number;

  @Column({ name: 'IsActive', type: 'bit', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'CreatedAt', type: 'datetime2', precision: 7 })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UpdatedAt', type: 'datetime2', precision: 7, nullable: true })
  updatedAt: Date;
}
