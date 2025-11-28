// src/turno/dto/update-turno.dto.ts

import { PartialType } from '@nestjs/mapped-types'; 
import { CreateTurnoDto } from './create-turno.dto';

// Todas las propiedades de CreateTurnoDto se vuelven opcionales
export class UpdateTurnoDto extends PartialType(CreateTurnoDto) {}