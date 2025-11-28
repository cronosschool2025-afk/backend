// src/turno/dto/create-turno.dto.ts

import { IsString, IsNotEmpty, IsInt, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTurnoDto {
  
  @ApiProperty({ description: 'Nombre del turno (ej: Matutino, Vespertino, Nocturno).' })
  @IsNotEmpty({ message: 'El nombre es obligatorio.' })
  @IsString({ message: 'El nombre debe ser una cadena de texto.' })
  nombre: string; // varchar(100)

  @ApiProperty({ description: 'Código del día de inicio (ej: 1=Lunes, 7=Domingo).' })
  @IsNotEmpty()
  @IsInt()
  @Min(1) @Max(7) // Asumo que son códigos de día (1 a 7)
  dia_inicio: number; // int2

  @ApiProperty({ description: 'Código del día de fin.' })
  @IsNotEmpty()
  @IsInt()
  @Min(1) @Max(7)
  dia_fin: number; // int2

  @ApiProperty({ description: 'Hora de inicio (formato HH:MM:SS).' })
  @IsNotEmpty()
  @IsString()
  hora_inicio: string; // time(6)

  @ApiProperty({ description: 'Hora de fin (formato HH:MM:SS).' })
  @IsNotEmpty()
  @IsString()
  hora_fin: string; // time(6)
}