import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('students')//tabla d estudiantes
export class StudentEntity {

  @PrimaryGeneratedColumn()//genra el id
  id: number;

  @Column()//una columna x tabla
  nombres: string;

  @Column()
  apellidos: string;

  @Column({ unique: true })//unico
  matricula: string;

  @Column()
  carrera: string;

  @Column()
  semestre: number;

  @Column({ type: 'float' })
  promedio: number;

  @Column({ unique: true })
  documento: string;

  @Column({ unique: true })
  email: string;

  @Column({
    type: 'varchar',
    })
    estado: 'ACTIVO' | 'INACTIVO' | 'GRADUADO' | 'RETIRADO';
}
//student,entity decide como se almacena los datos en postgresqlm y el interface define la estructura