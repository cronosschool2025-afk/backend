// src/aula/entities/aula.entity.ts

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Edificio } from '../../edificio/entities/edificio.entity'; 

@Entity('aula') 
export class Aula {

  // --- COLUMNAS PRINCIPALES ---

  @PrimaryGeneratedColumn() // TypeORM mapea esto a autoincremental INT/INT4
  id: number; // CAMBIO: de string a number

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ type: 'varchar', length: 20, nullable: true }) // NUEVO CAMPO
  abreviatura: string;

  @Column({ type: 'varchar', length: 50, nullable: true }) // NUEVO CAMPO
  ubicacion: string;

  @Column({ type: 'int' })
  capacidad: number;

  // --- RELACIÓN MANY-TO-ONE (edificio) ---

  // 1. Clave Foránea (FK)
  @Column({ name: 'id_edificio', type: 'int' }) // CAMBIO: tipo y nombre de columna
  id_edificio: number; // CAMBIO: de string a number

  // 2. Definición de la Relación:
  @ManyToOne(() => Edificio, (edificio) => edificio.aulas)
  @JoinColumn({ name: 'id_edificio' }) // Usa el nombre de la FK
  edificio: Edificio; 
  
  // NOTA: Si Edificio también usa ID de tipo INT4, su entidad debe ser Edificio { @PrimaryGeneratedColumn() id: number; ... }
}