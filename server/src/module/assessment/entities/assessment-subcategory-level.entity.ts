import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

@Entity('tbl_AssessmentSubcategoryLevels')
export class AssessmentSubcategoryLevelsEntity {
  @PrimaryGeneratedColumn({ name: 'LevelID' })
  levelId: number;

  @Column({ name: 'SubcategoryID', type: 'int' })
  subcategoryId: number;

  @Column({ name: 'LevelName', type: 'nvarchar', length: 100 })
  levelName: string;

  @Column({ name: 'LevelNameEn', type: 'nvarchar', length: 100, nullable: true })
  levelNameEn: string;

  @Column({ name: 'Description', type: 'nvarchar', length: 'MAX', nullable: true })
  description: string;

  @Column({ name: 'MinScore', type: 'decimal', precision: 10, scale: 2, nullable: true })
  minScore: number;

  @Column({ name: 'MaxScore', type: 'decimal', precision: 10, scale: 2, nullable: true })
  maxScore: number;

  @Column({ name: 'ColorCode', type: 'nvarchar', length: 20, nullable: true })
  colorCode: string;

  @Column({ name: 'Severity', type: 'int', nullable: true })
  severity: number;

  @Column({ name: 'DisplayOrder', type: 'int', nullable: true })
  displayOrder: number;

  @Column({ name: 'IsActive', type: 'bit', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'CreatedAt', type: 'datetime2', precision: 7 })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UpdatedAt', type: 'datetime2', precision: 7, nullable: true })
  updatedAt: Date;
}
