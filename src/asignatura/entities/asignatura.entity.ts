// src/asignatura/entities/asignatura.entity.ts

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Division } from '../../division/entities/division.entity'; 

@Entity('asignatura') 
export class Asignatura {

  // --- COLUMNAS PRINCIPALES ---

  @PrimaryGeneratedColumn() 
  id: number; // int4

  @Column({ type: 'varchar', length: 150 })
  nombre: string;

  @Column({ type: 'varchar', length: 20 })
  abreviatura: string;

  @Column({ name: 'color_identificador', type: 'varchar', length: 7, nullable: true })
  colorIdentificador: string;

  @Column({ type: 'varchar' }) // Mapeo para 'tipo'
  tipo: string;

  @Column({ name: 'horas_semanales', type: 'int' })
  horasSemanales: number;

  @Column({ name: 'duracion_bloque_horas_min', type: 'int' })
  duracionBloqueHorasMin: number;

  @Column({ name: 'duracion_bloque_horas_max', type: 'int' })
  duracionBloqueHorasMax: number;

  // --- RELACIÓN MANY-TO-ONE (DIVISION) ---
  
  // 1. Clave Foránea (FK)
  @Column({ name: 'division_id', type: 'int' }) 
  division_id: number; 

  // 2. Definición de la Relación:
  @ManyToOne(() => Division, (division) => division.asignaturas) 
  @JoinColumn({ name: 'division_id' }) 
  division: Division; 
}