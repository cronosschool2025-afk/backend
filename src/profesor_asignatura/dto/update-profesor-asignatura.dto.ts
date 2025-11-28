import { IsNotEmpty, IsArray, IsOptional, IsNumber } from 'class-validator';

export class UpdateProfesorAsignaturaDto {
  @IsOptional()
  @IsNumber()
  id_profesor?: number;

  @IsOptional()
  @IsNumber()
  id_asignatura?: number;

  @IsOptional()
  @IsNumber()
  id_periodo?: number;

  @IsOptional() 
  @IsArray()
  @IsNumber({}, { each: true })
  id_grupos?: number[];
}