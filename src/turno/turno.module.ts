// src/turno/turno.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TurnoService } from './turno.service';
import { TurnoController } from './turno.controller';
import { Turno } from './entities/turno.entity'; 

@Module({
  imports: [
    TypeOrmModule.forFeature([Turno]), 
  ],
  controllers: [TurnoController],
  providers: [TurnoService],
  exports: [TurnoService, TypeOrmModule]
})
export class TurnoModule {}