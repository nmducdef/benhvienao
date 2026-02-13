import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_PatientDocuments')
export class PatientDocumentEntity {
  @PrimaryGeneratedColumn({ type: 'int', name: 'Document_ID' })
  Document_ID: number;

  @Column({ type: 'numeric', precision: 18, scale: 0, nullable: false })
  Patient_ID: number;

  @Column({ type: 'int', nullable: true })
  CenterID: number;

  @Column({ type: 'nvarchar', length: 100, nullable: true })
  BatchID: string;

  @Column({ type: 'nvarchar', length: 50, nullable: true })
  DocumentType: string;

  @Column({ type: 'nvarchar', length: 255, nullable: false })
  FileName: string;

  @Column({ type: 'nvarchar', length: 500, nullable: false })
  FilePath: string;

  @Column({ type: 'bigint', nullable: true })
  FileSize: number;

  @Column({ type: 'nvarchar', length: 10, nullable: true })
  FileExtension: string;

  @Column({ type: 'nvarchar', length: 100, nullable: true })
  MimeType: string;

  @Column({ type: 'nvarchar', length: 200, nullable: true })
  Title: string;

  @Column({ type: 'nvarchar', length: 1000, nullable: true })
  Description: string;

  @Column({ type: 'datetime', nullable: true })
  VisitDate: Date;

  @Column({ type: 'nvarchar', length: 100, nullable: true })
  UploadedBy: string;

  @Column({ type: 'datetime', default: () => 'GETDATE()' })
  CreatedAt: Date;

  @Column({ type: 'datetime', default: () => 'GETDATE()' })
  UpdatedAt: Date;

  @Column({ type: 'bit', default: false })
  IsDeleted: boolean;
}
