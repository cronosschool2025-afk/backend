import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, OneToOne } from 'typeorm';
import { Profesor } from '../../profesor/entities/profesor.entity';
import { Estudiante } from '../../estudiantes/entities/estudiante.entity';


@Entity('usuario')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ type: 'varchar', length: 100 })
  apellido_paterno: string;

  @Column({ type: 'varchar', length: 100 })
  apellido_materno: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  correo_electronico: string;

  @Column({ type: 'varchar', length: 255 })
  contrasena: string;

  @Column({ 
    type: 'varchar',
    default: 'estudiante' 
  })
  rol: string;

  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha_registro: Date;

  @OneToOne(() => Profesor, profesor => profesor.usuario)
  profesor: Profesor;

  @OneToOne(() => Estudiante, estudiante => estudiante.usuario)
  estudiante: Estudiante;
}