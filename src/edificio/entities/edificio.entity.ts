// src/edificio/entities/edificio.entity.ts

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Division } from '../../division/entities/division.entity'; 
import { Aula } from '../../aula/entities/aula.entity'; // La entidad que ya creaste

@Entity('edificio') 
export class Edificio {

  // --- COLUMNAS PRINCIPALES ---

  @PrimaryGeneratedColumn() 
  id: number; // int4

  @Column({ type: 'varchar', length: 150 })
  nombre: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  abreviatura: string;

  @Column({ type: 'varchar' }) // Usamos varchar o el tipo que corresponda en la DB
  tipo: string;

  // --- RELACIÓN MANY-TO-ONE (division) ---

  // 1. Clave Foránea (FK)
  @Column({ name: 'id_division', type: 'int' }) 
  id_division: number; 

  // 2. Definición de la Relación: Un edificio pertenece a una división
  @ManyToOne(() => Division, (division) => division.edificios) // Asumo que Edificio[] se llama 'edificios' en Division.entity
  @JoinColumn({ name: 'id_division' }) 
  division: Division; 

  // --- RELACIÓN ONE-TO-MANY (aulas) ---

  // Un edificio tiene muchas aulas
  @OneToMany(() => Aula, (aula) => aula.edificio) // 'edificio' es la propiedad de relación en Aula.entity
  aulas: Aula[]; 
}