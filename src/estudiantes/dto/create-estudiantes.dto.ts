import { IsString, IsInt, IsNotEmpty, MinLength } from 'class-validator';

export class CreateEstudianteDto {
  @IsInt()
  @IsNotEmpty()
  id_grupo: number;

  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  matricula: string;

  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsNotEmpty()
  correo_electronico: string;

  @IsString()
  @IsNotEmpty()
  apellido_paterno: string;

  @IsString()
  @IsNotEmpty()
  apellido_materno: string;
}
