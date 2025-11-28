// src/profesor_asignatura/entities/profesor_asignatura.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Profesor } from '../../profesor/entities/profesor.entity';
import { Asignatura } from '../../asignatura/entities/asignatura.entity';
import { Periodo } from '../../periodo/entities/periodo.entity';
import { ProfesorAsignaturaGrupo } from '../../profesor-asignatura-grupo/entities/profesor-asignatura-grupo.entity';

@Entity('profesor_asignatura')
export class ProfesorAsignatura {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'integer' })
  id_profesor: number;

  @Column({ type: 'integer' })
  id_asignatura: number;

  @Column({ type: 'integer' })
  id_periodo: number;

  // ===== RELACIONES =====

  @ManyToOne(() => Profesor, { eager: false })
  @JoinColumn({ name: 'id_profesor' })
  profesor: Profesor;

  @ManyToOne(() => Asignatura, { eager: false })
  @JoinColumn({ name: 'id_asignatura' })
  asignatura: Asignatura;

  @ManyToOne(() => Periodo, { eager: false })
  @JoinColumn({ name: 'id_periodo' })
  periodo: Periodo;

  @OneToMany(() => ProfesorAsignaturaGrupo, (pag) => pag.profesorAsignatura)
  gruposAsignados: ProfesorAsignaturaGrupo[];
}