import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ProfesorAsignaturaGrupo } from './entities/profesor-asignatura-grupo.entity';
import { ProfesorAsignatura } from '../profesor_asignatura/entities/profesor_asignatura.entity';
import { Grupo } from '../grupo/entities/grupo.entity';

import { ProfesorAsignaturaGrupoService } from './profesor-asignatura-grupo.service';
import { ProfesorAsignaturaGrupoController } from './profesor-asignatura-grupo.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProfesorAsignaturaGrupo,
      ProfesorAsignatura,
      Grupo,
    ]),
  ],
  controllers: [ProfesorAsignaturaGrupoController],
  providers: [ProfesorAsignaturaGrupoService],
  exports: [TypeOrmModule], // opcional pero recomendado
})
export class ProfesorAsignaturaGrupoModule {}