// src/division/entities/division.entity.ts

import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Grupo } from '../../grupo/entities/grupo.entity'; 
import { Asignatura } from '../../asignatura/entities/asignatura.entity'; 
import { Edificio } from '../../edificio/entities/edificio.entity'; // <-- 1. IMPORTAR EDIFICIO

@Entity('division') 
export class Division {

  // --- COLUMNAS PRINCIPALES ---

  @PrimaryGeneratedColumn() 
  id: number; 

  @Column({ type: 'varchar', length: 150 })
  nombre: string;

  @Column({ type: 'varchar', length: 20 })
  abreviatura: string;

  // --- RELACIONES INVERSAS (ONE-TO-MANY) ---

  // 2. AÑADIR LA RELACIÓN INVERSA CON EDIFICIO
  @OneToMany(() => Edificio, (edificio) => edificio.division)
  edificios: Edificio[]; // <-- ¡Esta es la propiedad 'edificios' que faltaba!

  // Una división tiene muchos grupos
  @OneToMany(() => Grupo, (grupo) => grupo.division)
  grupos: Grupo[];

  // Una división tiene muchas asignaturas
  @OneToMany(() => Asignatura, (asignatura) => asignatura.division)
  asignaturas: Asignatura[];
}