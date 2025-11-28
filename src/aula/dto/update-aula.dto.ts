import { PartialType } from '@nestjs/mapped-types'; // Generalmente incluido
// Si solo instalaste @nestjs/swagger, también funciona importar desde ahí:
// import { PartialType } from '@nestjs/swagger'; 

import { CreateAulaDto } from './create-aula.dto';

/**
 * PartialType toma todas las propiedades de CreateAulaDto y las hace OPCIONALES.
 * Mantiene todas las reglas de validación (ej: @IsString, @IsInt, @IsUUID).
 */
export class UpdateAulaDto extends PartialType(CreateAulaDto) {}