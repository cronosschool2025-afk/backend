// src/edificio/dto/create-edificio.dto.ts

import { IsString, IsNotEmpty, IsInt, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEdificioDto {
  
  // 1. Clave Foránea (FK)
  @ApiProperty({ description: 'ID de la división a la que está asignado el edificio (int4)' })
  @IsNotEmpty({ message: 'El ID de la división es obligatorio.' })
  @IsInt({ message: 'El ID de la división debe ser un número entero.' })
  id_division: number; 

  // 2. Nombre
  @ApiProperty({ description: 'Nombre completo del edificio.' })
  @IsNotEmpty()
  @IsString()
  nombre: string; // varchar(150)

  // 3. Abreviatura
  @ApiProperty({ description: 'Abreviatura del edificio.' })
  @IsOptional() 
  @IsString()
  abreviatura: string; // varchar(20)

  // 4. Tipo (Asumo string, pero podrías usar @IsEnum si tienes un ENUM definido)
  @ApiProperty({ description: 'Tipo de edificio (ej: Académico, Administrativo, Laboratorio).' })
  @IsNotEmpty()
  @IsString()
  tipo: string; 
}