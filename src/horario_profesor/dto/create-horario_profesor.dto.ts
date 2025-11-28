// src/horario-profesor/dto/create-horario-profesor.dto.ts

import { IsString, IsNotEmpty, IsInt, IsBoolean, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateHorarioProfesorDto {
  
  // 1. Clave Foránea: Profesor (FK)
  @ApiProperty({ description: 'ID del profesor al que pertenece el horario.' })
  @IsNotEmpty({ message: 'El ID del profesor es obligatorio.' })
  @IsInt({ message: 'El ID del profesor debe ser un número entero.' })
  id_profesor: number; 

  // 2. Día (Asumo un string o enum para el día de la semana)
  @ApiProperty({ description: 'Día de la semana (ej: Lunes, Martes, o un código numérico).' })
  @IsNotEmpty()
  @IsString() // Se puede usar @IsNumber si prefieres un código numérico
  dia: string; 

  // 3. Hora (TypeORM generalmente usa string para TIME)
  @ApiProperty({ description: 'Hora de inicio del periodo de disponibilidad (formato HH:MM:SS).' })
  @IsNotEmpty()
  @IsString()
  // Nota: Puedes añadir validación de formato RegEx para asegurar HH:MM:SS si es necesario.
  hora: string; // time(6)

  // 4. Disponible
  @ApiProperty({ description: 'Estado de disponibilidad (true: disponible, false: ocupado).' })
  @IsNotEmpty()
  @IsBoolean()
  disponible: boolean; // bool
}

