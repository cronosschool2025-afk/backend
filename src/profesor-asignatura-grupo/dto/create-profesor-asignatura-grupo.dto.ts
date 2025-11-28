import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateProfesorAsignaturaGrupoDto {
  @IsNumber()
  @IsNotEmpty()
  id_profesor_asignatura: number;

  @IsNumber()
  @IsNotEmpty()
  id_grupo: number;
}