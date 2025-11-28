import { IsString, IsOptional, IsNumber, IsHexColor, Min } from 'class-validator';

export class UpdateAsignaturaDto {
  @IsString()
  @IsOptional()
  nombre?: string;

  @IsString()
  @IsOptional()
  abreviatura?: string;

  @IsString()
  @IsOptional()
  tipo?: string;

  @IsNumber()
  @IsOptional()
  division_id?: number;

  @IsHexColor()
  @IsOptional()
  color_identificador?: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  horas_semanales?: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  duracion_bloque_horas_min?: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  duracion_bloque_horas_max?: number;
}