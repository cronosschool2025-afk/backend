// src/horario-profesor/horario-profesor.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HorarioProfesorService } from './horario_profesor.service';
import { HorarioProfesorController } from './horario_profesor.controller';
import { HorarioProfesor } from './entities/horario_profesor.entity'; 

@Module({
  imports: [
    TypeOrmModule.forFeature([HorarioProfesor]), 
  ],
  controllers: [HorarioProfesorController],
  providers: [HorarioProfesorService],
  exports: [HorarioProfesorService, TypeOrmModule]
})
export class HorarioProfesorModule {}