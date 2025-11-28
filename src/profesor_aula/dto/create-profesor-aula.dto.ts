import { IsInt } from 'class-validator';

export class CreateProfesorAulaDto {
  @IsInt()
  id_profesor: number;

  @IsInt()
  id_aula: number;

  @IsInt()
  id_periodo: number;
}
