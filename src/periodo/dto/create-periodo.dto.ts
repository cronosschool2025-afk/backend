// src/periodo/dto/create-periodo.dto.ts

import { IsString, IsNotEmpty, IsDateString, IsBoolean, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePeriodoDto {
  
  @ApiProperty({ description: 'Nombre descriptivo del periodo (ej: 2024-2025/1).' })
  @IsNotEmpty({ message: 'El nombre es obligatorio.' })
  @IsString({ message: 'El nombre debe ser una cadena de texto.' })
  nombre: string; // varchar(100)

  @ApiProperty({ description: 'Fecha de inicio del periodo (formato YYYY-MM-DD).' })
  @IsNotEmpty()
  @IsDateString() // Valida que el string se parezca a un formato de fecha
  fecha_inicio: string; // date

  @ApiProperty({ description: 'Fecha de fin del periodo (formato YYYY-MM-DD).' })
  @IsNotEmpty()
  @IsDateString()
  fecha_fin: string; // date

  // Asumo que 'privilegio_default' es una cadena (varchar) o un valor específico.
  @ApiProperty({ description: 'Privilegio por defecto para los usuarios de este periodo.' })
  @IsOptional() 
  @IsString()
  privilegio_default: string; // (type)

  @ApiProperty({ description: 'Indica si el periodo está activo.' })
  @IsNotEmpty()
  @IsBoolean() // Esperamos un booleano (true/false)
  activo: boolean; // bool
}