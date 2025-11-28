import { IsNotEmpty, IsArray, IsOptional, IsNumber } from 'class-validator';

export class CreateProfesorAsignaturaDto {
  @IsNumber()
  @IsNotEmpty()
  id_profesor: number;

  @IsNumber()
  @IsNotEmpty()
  id_asignatura: number;

  @IsNumber()
  @IsNotEmpty()
  id_periodo: number;

  @IsOptional() 
  @IsArray()
  @IsNumber({}, { each: true })
  id_grupos?: number[];
}