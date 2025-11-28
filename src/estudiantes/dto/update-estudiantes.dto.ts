import { IsOptional, IsString, IsInt } from 'class-validator';

export class UpdateEstudianteDto {
  @IsOptional()
  @IsInt()
  id_grupo?: number;

  @IsOptional()
  @IsString()
  matricula?: string;

  @IsOptional()
  @IsString()
  nombre?: string;

  @IsOptional()
  @IsString()
  apellido_paterno?: string;

  @IsOptional()
  @IsString()
  apellido_materno?: string;

  @IsOptional()
  @IsString()
  correo_electronico?: string;
}
