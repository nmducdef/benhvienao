import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum TrainingType {
  BASIC = 'BASIC',
  SPECIAL = 'SPECIAL',
}

@Entity({ name: 'tbl_TrainingCategories' })
export class TrainingCategoryEntity {
  @PrimaryGeneratedColumn({ name: 'CategoryID' })
  categoryId: number;

  @Column({
    name: 'CategoryName',
    type: 'nvarchar',
    length: 100,
    nullable: false,
  })
  categoryName: string;

  @Column({
    name: 'CategoryNameEn',
    type: 'nvarchar',
    length: 100,
    nullable: true,
  })
  categoryNameEn?: string;

  @Column({
    name: 'TrainingType',
    type: 'nvarchar',
    length: 20,
    nullable: false,
  })
  trainingType: TrainingType;

  @Column({
    name: 'ImageData',
    type: 'varbinary',
    nullable: true,
  })
  imageData?: Buffer;

  @Column({
    name: 'ImageContentType',
    type: 'nvarchar',
    length: 50,
    nullable: true,
  })
  imageContentType?: string;

  @Column({
    name: 'Description',
    type: 'nvarchar',
    nullable: true,
  })
  description?: string;

  @Column({
    name: 'DisplayOrder',
    type: 'int',
    nullable: true,
  })
  displayOrder?: number;

  @Column({
    name: 'IsActive',
    type: 'bit',
    default: () => '1',
  })
  isActive: boolean;

  @CreateDateColumn({
    name: 'CreatedAt',
    type: 'datetime2',
    precision: 7,
    default: () => 'GETDATE()',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'UpdatedAt',
    type: 'datetime2',
    precision: 7,
    default: () => 'GETDATE()',
  })
  updatedAt: Date;
}
