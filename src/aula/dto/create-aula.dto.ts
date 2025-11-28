// src/aula/dto/create-aula.dto.ts

import { IsString, IsNotEmpty, IsInt, Min, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAulaDto {

  // Asumo que el 'id' se genera automáticamente en la DB, por eso no se incluye aquí.
  
  @ApiProperty({ description: 'ID del edificio al que pertenece el aula (int4)' })
  @IsNotEmpty({ message: 'El ID del edificio es obligatorio.' })
  @IsInt({ message: 'El ID del edificio debe ser un número entero.' })
  id_edificio: number; // CAMBIO: de string a number/int

  @ApiProperty({ description: 'Nombre del aula (ej: Aula Magna)' })
  @IsNotEmpty()
  @IsString()
  nombre: string;

  @ApiProperty({ description: 'Abreviatura corta del aula (ej: AM)' })
  @IsOptional() // Hacemos opcional si no es siempre necesario
  @IsString()
  abreviatura: string; // NUEVO CAMPO

  @ApiProperty({ description: 'Ubicación dentro del edificio (ej: 2do piso, ala sur)' })
  @IsOptional() // Hacemos opcional
  @IsString()
  ubicacion: string; // NUEVO CAMPO

  @ApiProperty({ description: 'Capacidad máxima de estudiantes (int4)' })
  @IsNotEmpty()
  @IsInt()
  @Min(1)
  capacidad: number;
}