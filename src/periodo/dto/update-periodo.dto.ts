// src/periodo/dto/update-periodo.dto.ts

import { PartialType } from '@nestjs/mapped-types'; 
import { CreatePeriodoDto } from './create-periodo.dto';

// Todas las propiedades de CreatePeriodoDto se vuelven opcionales
export class UpdatePeriodoDto extends PartialType(CreatePeriodoDto) {}