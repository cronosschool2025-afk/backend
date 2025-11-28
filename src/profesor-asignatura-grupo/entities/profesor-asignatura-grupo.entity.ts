// src/profesor-asignatura-grupo/entities/profesor-asignatura-grupo.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { ProfesorAsignatura } from '../../profesor_asignatura/entities/profesor_asignatura.entity';
import { Grupo } from '../../grupo/entities/grupo.entity';

@Entity('profesor_asignatura_grupo')
export class ProfesorAsignaturaGrupo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'integer' })
  id_profesor_asignatura: number;

  @Column({ type: 'integer' })
  id_grupo: number;

  // ===== RELACIONES =====

  @ManyToOne(() => ProfesorAsignatura, (pa) => pa.gruposAsignados, { eager: false })
  @JoinColumn({ name: 'id_profesor_asignatura' })
  profesorAsignatura: ProfesorAsignatura;

  @ManyToOne(() => Grupo, { eager: false })
  @JoinColumn({ name: 'id_grupo' })
  grupo: Grupo;
}