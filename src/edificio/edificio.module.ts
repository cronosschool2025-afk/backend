// src/edificio/edificio.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EdificioService } from './edificio.service';
import { EdificioController } from './edificio.controller';
import { Edificio } from './entities/edificio.entity'; 

@Module({
  imports: [
    TypeOrmModule.forFeature([Edificio]), // Registrar la Entidad
  ],
  controllers: [EdificioController],
  providers: [EdificioService],
  exports: [EdificioService, TypeOrmModule]
})
export class EdificioModule {}