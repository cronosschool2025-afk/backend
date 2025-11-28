import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HorarioProfesorAsignatura } from './entities/horario-profesor-asignatura.entity';
import { HorarioProfesorAsignaturaService } from './horario-profesor-asignatura.service';
import { HorarioProfesorAsignaturaController } from './horario-profesor-asignatura.controller';

@Module({
  imports: [TypeOrmModule.forFeature([HorarioProfesorAsignatura])],
  controllers: [HorarioProfesorAsignaturaController],
  providers: [HorarioProfesorAsignaturaService],
  exports: [HorarioProfesorAsignaturaService],
})
export class HorarioProfesorAsignaturaModule {}
