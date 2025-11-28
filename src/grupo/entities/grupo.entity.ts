// src/grupo/entities/grupo.entity.ts

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Division } from '../../division/entities/division.entity'; 
import { Profesor } from '../../profesor/entities/profesor.entity'; // Necesitas esta entidad
import { Turno } from '../../turno/entities/turno.entity'; // Necesitas esta entidad

@Entity('grupo') 
export class Grupo {

  // --- COLUMNAS PRINCIPALES ---

  @PrimaryGeneratedColumn() 
  id: number; // int4

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  abreviatura: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  grado: string;

  @Column({ name: 'color_identificador', type: 'varchar', length: 7, nullable: true })
  colorIdentificador: string;

  // --- RELACIÓN MANY-TO-ONE (TURNO) ---
  @Column({ name: 'id_turno', type: 'int' }) 
  id_turno: number; 

  @ManyToOne(() => Turno, (turno) => turno.grupos) 
  @JoinColumn({ name: 'id_turno' }) 
  turno: Turno; 
  
  // --- RELACIÓN MANY-TO-ONE (DIVISIÓN) ---
  @Column({ name: 'id_division', type: 'int' }) 
  id_division: number; 

  @ManyToOne(() => Division, (division) => division.grupos) 
  @JoinColumn({ name: 'id_division' }) 
  division: Division; 

  // --- RELACIÓN MANY-TO-ONE (TUTOR/PROFESOR) ---
  @Column({ name: 'tutor_id', type: 'int' }) 
  tutor_id: number; 

  @ManyToOne(() => Profesor, (profesor) => profesor.gruposTutorados) // Asumo que en Profesor[] se llama 'gruposTutorados'
  @JoinColumn({ name: 'tutor_id' }) 
  tutor: Profesor;
}