import { IsString, IsEmail, IsOptional } from 'class-validator';

export class UpdateProfesorDto {
  @IsString()
  @IsOptional()
  nombre?: string;

  @IsString()
  @IsOptional()
  apellido_paterno?: string;

  @IsString()
  @IsOptional()
  apellido_materno?: string;

  @IsEmail()
  @IsOptional()
  correo_electronico?: string;

  @IsString()
  @IsOptional()
  telefono?: string;

  @IsString()
  @IsOptional()
  titulo?: string;
}