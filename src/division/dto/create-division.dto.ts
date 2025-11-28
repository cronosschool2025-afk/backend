// src/division/dto/create-division.dto.ts

import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDivisionDto {
  
  @ApiProperty({ description: 'Nombre completo de la división (ej: Ingeniería Civil)' })
  @IsNotEmpty({ message: 'El nombre es obligatorio.' })
  @IsString({ message: 'El nombre debe ser una cadena de texto.' })
  nombre: string; // varchar(150)

  @ApiProperty({ description: 'Abreviatura de la división (ej: IC)' })
  @IsNotEmpty({ message: 'La abreviatura es obligatoria.' })
  @IsString({ message: 'La abreviatura debe ser una cadena de texto.' })
  abreviatura: string; // varchar(20)
}