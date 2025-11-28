// src/edificio/dto/update-edificio.dto.ts

import { PartialType } from '@nestjs/mapped-types'; 
import { CreateEdificioDto } from './create-edificio.dto';

// Todas las propiedades de CreateEdificioDto se vuelven opcionales
export class UpdateEdificioDto extends PartialType(CreateEdificioDto) {}