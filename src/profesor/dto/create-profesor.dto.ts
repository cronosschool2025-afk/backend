// src/profesor/dto/create-profesor.dto.ts

import { IsString, IsEmail, IsOptional, MinLength } from 'class-validator';

export class CreateProfesorDto {
  @IsString()
  @MinLength(2)
  nombre: string;

  @IsString()
  @IsOptional()
  apellido_paterno?: string;

  @IsString()
  @IsOptional()
  apellido_materno?: string;

  @IsEmail()
  correo_electronico: string;

  @IsString()
  @IsOptional()
  telefono?: string;

  @IsString()
  @IsOptional()
  titulo?: string;
}

