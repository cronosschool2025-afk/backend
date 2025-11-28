// src/periodo/entities/periodo.entity.ts

import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'; 
// Si tu diagrama completo tiene relaciones (ej: con HorarioClase o Grupo), debes añadir los decoradores OneToMany y las entidades relacionadas.

@Entity('periodo') 
export class Periodo {

  // --- CLAVE PRIMARIA (Ajustada a 'id' de la BD) ---
  @PrimaryGeneratedColumn() 
  id: number; // <-- ¡Corregido! Ahora la propiedad se llama 'id'

  // --- COLUMNAS PRINCIPALES ---

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  // Las columnas de snake_case que no son PK mantienen el mapeo 'name'
  @Column({ name: 'fecha_inicio', type: 'date' })
  fechaInicio: Date; 

  @Column({ name: 'fecha_fin', type: 'date' })
  fechaFin: Date;

  @Column({ name: 'privilegio_default', type: 'varchar', nullable: true })
  privilegioDefault: string; 

  @Column({ type: 'boolean', default: false })
  activo: boolean;
}