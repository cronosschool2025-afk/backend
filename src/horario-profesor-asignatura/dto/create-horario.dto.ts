import { IsInt, IsString, IsNotEmpty } from 'class-validator';

export class CreateHorarioDto {
  @IsInt()
  id_aula: number;

  @IsInt()
  id_grupo: number;

  @IsInt()
  dia: number;

  @IsString()
  @IsNotEmpty()
  hora: string; // formato HH:mm:ss
}
