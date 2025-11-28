import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfesorAsignatura } from './entities/profesor_asignatura.entity';
import { ProfesorAsignaturaGrupo } from '../profesor-asignatura-grupo/entities/profesor-asignatura-grupo.entity';
import { ProfesorAsignaturaService } from './profesor_asignatura.service';
import { ProfesorAsignaturaController } from './profesor_asignatura.controller';
import { ProfesorAsignaturaGrupoService } from '../profesor-asignatura-grupo/profesor-asignatura-grupo.service';
import { ProfesorAsignaturaGrupoController } from '../profesor-asignatura-grupo/profesor-asignatura-grupo.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ProfesorAsignatura, ProfesorAsignaturaGrupo])],
  controllers: [ProfesorAsignaturaController, ProfesorAsignaturaGrupoController],
  providers: [ProfesorAsignaturaService, ProfesorAsignaturaGrupoService],
})
export class ProfesorAsignaturaModule {}