import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';

@Entity('tbl_AssessmentCategories')
export class AssessmentCategoryEntity {
  @PrimaryGeneratedColumn({ name: 'CategoryID' })
  categoryId: number;

  @Column({ name: 'CategoryName', type: 'nvarchar', length: 100 })
  categoryName: string;

  @Column({ name: 'CategoryNameEn', type: 'nvarchar', length: 100, nullable: true })
  categoryNameEn: string;

  @Column({ name: 'Description', type: 'nvarchar', length: 'MAX', nullable: true })
  description: string;

  @Column({ name: 'DisplayOrder', type: 'int', nullable: true })
  displayOrder: number;

  @Column({ name: 'IsActive', type: 'bit', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'CreatedAt', type: 'datetime2', precision: 7 })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UpdatedAt', type: 'datetime2', precision: 7, nullable: true })
  updatedAt: Date;
}
