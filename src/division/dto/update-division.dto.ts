// src/division/dto/update-division.dto.ts

import { PartialType } from '@nestjs/mapped-types'; 
import { CreateDivisionDto } from './create-division.dto';

// Todas las propiedades de CreateDivisionDto se vuelven opcionales
export class UpdateDivisionDto extends PartialType(CreateDivisionDto) {}