import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'L_Surveys' })
export class SurveyEntity {
  @PrimaryColumn({ type: 'smallint' })
  Survey_ID: number;

  @Column({ type: 'varchar', length: 10 })
  Survey_Code: string;

  @Column({ type: 'nvarchar', length: 100 })
  Survey_Name: string;

  @Column({ type: 'varchar', length: 10, nullable: true })
  Parent_Code: string | null;

  @Column({ type: 'smallint', nullable: true })
  intOrder: number | null;

  @Column({ type: 'tinyint', nullable: true })
  Survey_Type: number | null;

  @Column({ type: 'nvarchar', length: 255, nullable: true })
  sDesc: string | null;

  @Column({ type: 'int', nullable: true })
  hien_thi: number | null;
}
