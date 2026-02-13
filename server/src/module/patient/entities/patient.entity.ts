import { Column, Entity } from 'typeorm';

@Entity('tbl_Patients')
export class PatientEntity {
  @Column('numeric', {
    name: 'Patient_ID',
    primary: true,
    generated: 'increment',
    precision: 18,
    scale: 0,
  })
  Patient_ID: number;

  @Column({ type: 'nvarchar', length: 50, nullable: false })
  PID: string;

  @Column({ type: 'nvarchar', length: 100, nullable: false })
  Patient_Name: string;

  @Column({ type: 'nvarchar', length: 200, nullable: true })
  Address: string;

  @Column({ type: 'int', nullable: true })
  YEAR_BIRTH: number;

  @Column({ type: 'bit', nullable: false })
  Sex: boolean;

  @Column({ type: 'datetime', nullable: true })
  DOB: Date;

  @Column({ type: 'nvarchar', length: 50, nullable: true })
  IdentifyNum: string;

  @Column({ type: 'nvarchar', length: 100, nullable: true })
  Email: string;

  @Column({ type: 'nvarchar', length: 50, nullable: true })
  Telephone: string;

  @Column({ type: 'nvarchar', length: 100, nullable: true })
  Real_Patient_Name: string;

  @Column({ type: 'nvarchar', length: 50, nullable: true })
  Real_Patient_Code: string;

  @Column({ type: 'nvarchar', length: 50, nullable: true })
  PassportNo: string;

  @Column({ type: 'smallint', nullable: true })
  Country_Id: number;

  @Column({ type: 'nvarchar', length: 200, nullable: true })
  DiaChiLamViec: string;

  @Column({ type: 'float', nullable: true })
  CanNang: number;

  @Column({ type: 'float', nullable: true })
  ChieuCao: number;

  @Column({ type: 'float', nullable: true })
  BMI: number;

  @Column({ type: 'nvarchar', length: 1000, nullable: true })
  Diagnostic: string;

  @Column({ type: 'nvarchar', length: 500, nullable: true })
  Diagnostic_Addition: string;

  @Column({ type: 'nvarchar', length: 500, nullable: true })
  Comment: string;

  @Column({ type: 'int', nullable: true })
  ObjectType: number;

  @Column({ type: 'nvarchar', length: 100, nullable: true })
  User_ID: string;

  @Column({ type: 'int', nullable: true })
  Organization_ID: number;

  @Column({ type: 'int', nullable: true })
  Position_ID: number;

  @Column({ type: 'datetime', nullable: false, default: () => 'GETDATE()' })
  DATEUPDATE: Date;

  @Column({ type: 'int', nullable: true })
  DinhDanhCaNhan_Id: number;

  @Column({ type: 'smallint', nullable: true })
  ObjectOriginal_Id: number;

  @Column({ type: 'int', nullable: true })
  CenterID: number;

  @Column({ type: 'int', nullable: true })
  ProvinceID: number;

  @Column({ type: 'int', nullable: true })
  DistrictID: number;

  @Column({ type: 'bit', default: true })
  Status_Display: boolean;
}
