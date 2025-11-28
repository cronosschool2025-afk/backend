// src/horario-profesor/entities/horario-profesor.entity.ts

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Profesor } from '../../profesor/entities/profesor.entity'; // Necesitas esta entidad

@Entity('horario_profesor') 
export class HorarioProfesor {

  // --- COLUMNAS PRINCIPALES ---

  @PrimaryGeneratedColumn() 
  id: number; // int4

  @Column({ type: 'varchar', length: 20 }) // Ajusta el tipo/longitud si 'dia' es un enum o int
  dia: string; 

  @Column({ type: 'time' }) // Mapea al tipo TIME de la DB
  hora: string; 

  @Column({ type: 'boolean', default: true }) // Mapea a BOOLEAN de la DB
  disponible: boolean;

  // --- RELACIÓN MANY-TO-ONE (PROFESOR) ---
  
  // 1. Clave Foránea (FK)
  @Column({ name: 'id_profesor', type: 'int' }) 
  id_profesor: number; 

  // 2. Definición de la Relación:
  @ManyToOne(() => Profesor, (profesor) => profesor.horarios) // Asumo que en Profesor[] se llama 'horarios'
  @JoinColumn({ name: 'id_profesor' }) 
  profesor: Profesor;
}