// src/periodo/periodo.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PeriodoService } from './periodo.service';
import { PeriodoController } from './periodo.controller';
import { Periodo } from './entities/periodo.entity'; 

@Module({
  imports: [
    TypeOrmModule.forFeature([Periodo]), 
  ],
  controllers: [PeriodoController],
  providers: [PeriodoService],
  exports: [PeriodoService, TypeOrmModule]
})
export class PeriodoModule {}