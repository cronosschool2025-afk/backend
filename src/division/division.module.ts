// src/division/division.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DivisionService } from './division.service';
import { DivisionController } from './division.controller';
import { Division } from './entities/division.entity'; 

@Module({
  imports: [
    TypeOrmModule.forFeature([Division]), // Registrar la Entidad
  ],
  controllers: [DivisionController],
  providers: [DivisionService],
  exports: [DivisionService, TypeOrmModule] // Exportar para que otros módulos (ej. Grupo) puedan usarlo
})
export class DivisionModule {}