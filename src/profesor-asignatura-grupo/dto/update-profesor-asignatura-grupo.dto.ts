import { PartialType } from '@nestjs/mapped-types';
import { CreateProfesorAsignaturaGrupoDto } from './create-profesor-asignatura-grupo.dto';

export class UpdateProfesorAsignaturaGrupoDto extends PartialType(CreateProfesorAsignaturaGrupoDto) {}