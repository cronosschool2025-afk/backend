// src/aula/aula.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // 1. ¡Importar TypeOrmModule!
import { AulaService } from './aula.service';
import { AulaController } from './aula.controller';
import { Aula } from './entities/aula.entity'; // 2. ¡Importar la Entidad Aula!

@Module({
  imports: [
    // 3. Registrar la Entidad: Esto provee el AulaRepository
    TypeOrmModule.forFeature([Aula]),
  ],
  controllers: [AulaController],
  providers: [AulaService],
  // 4. (Opcional) Si otros módulos necesitan usar Aula, debes exportar el TypeOrmModule.
  exports: [TypeOrmModule], 
})
export class AulaModule {}