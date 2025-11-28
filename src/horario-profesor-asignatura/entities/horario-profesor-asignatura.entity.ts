import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Grupo } from '../../grupo/entities/grupo.entity';
import { Aula } from '../../aula/entities/aula.entity';
import { ProfesorAsignatura } from '../../profesor_asignatura/entities/profesor_asignatura.entity';

@Entity('horario_clases')
export class HorarioProfesorAsignatura {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  id_profesor_asignatura: number;

  @Column()
  id_aula: number;

  @Column()
  id_grupo: number;

  @Column({ type: 'smallint' })
  dia: number; // 1=Lunes, ..., 6=Sábado

  @Column({ type: 'time' })
  hora: string;

  // ➤ RELACIONES
  @ManyToOne(() => Grupo)
  @JoinColumn({ name: 'id_grupo' })
  grupo: Grupo;

  @ManyToOne(() => Aula)
  @JoinColumn({ name: 'id_aula' })
  aula: Aula;

  @ManyToOne(() => ProfesorAsignatura)
  @JoinColumn({ name: 'id_profesor_asignatura' })
  profesorAsignatura: ProfesorAsignatura;
}