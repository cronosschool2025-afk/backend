// src/asignatura/asignatura.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Asignatura } from './entities/asignatura.entity';
import { CreateAsignaturaDto } from './dto/create-asignatura.dto';
import { UpdateAsignaturaDto } from './dto/update-asignatura.dto';

@Injectable()
export class AsignaturaService {
  constructor(
    @InjectRepository(Asignatura)
    private readonly asignaturaRepository: Repository<Asignatura>,
  ) {}

  // CREATE (Corregido: Mapeo explícito de snake_case a camelCase)
  async create(createAsignaturaDto: CreateAsignaturaDto): Promise<Asignatura> {
    
    // 1. Desestructurar DTO para manejar los nombres con guion bajo
    const { 
        nombre, abreviatura, tipo, 
        division_id, 
        color_identificador, 
        horas_semanales, // Campo problemático
        duracion_bloque_horas_min,
        duracion_bloque_horas_max
    } = createAsignaturaDto;
    
    // 2. Crear la instancia mapeando los campos del DTO (snake_case) a la Entidad (camelCase)
    const asignatura = this.asignaturaRepository.create({
        nombre, 
        abreviatura, 
        tipo,
        division_id, // FKs sin cambio de nombre pasan directamente
        colorIdentificador: color_identificador, // Mapeo
        
        // Mapeo de los tres campos problemáticos:
        horasSemanales: horas_semanales, // <-- ¡SOLUCIÓN para NULL VALUE!
        duracionBloqueHorasMin: duracion_bloque_horas_min, // Mapeo
        duracionBloqueHorasMax: duracion_bloque_horas_max, // Mapeo
    });
    
    return this.asignaturaRepository.save(asignatura);
  }

  // READ ALL
  async findAll(): Promise<Asignatura[]> {
    return this.asignaturaRepository.find({
      relations: ['division'], 
    });
  }

  // READ ONE
  async findOne(id: number): Promise<Asignatura> {
    const asignatura = await this.asignaturaRepository.findOne({
      where: { id },
      relations: ['division'],
    });

    if (!asignatura) {
      throw new NotFoundException(`Asignatura con ID "${id}" no encontrada.`);
    }
    return asignatura;
  }

  // UPDATE (Corregido: Mapeo explícito y recarga de la Entidad)
  async update(id: number, updateAsignaturaDto: UpdateAsignaturaDto): Promise<Asignatura> {
    
    // 1. Mapear DTO (snake_case) a un objeto de actualización (camelCase)
    const { 
        division_id, nombre, abreviatura, tipo, 
        color_identificador, 
        horas_semanales, 
        duracion_bloque_horas_min, 
        duracion_bloque_horas_max, 
        ...rest 
    } = updateAsignaturaDto;
    
    const updateObject = {
        ...rest, 
        // Mapeo de campos existentes, solo si están presentes en el DTO
        ...(division_id !== undefined && { division_id }),
        ...(nombre !== undefined && { nombre }),
        ...(abreviatura !== undefined && { abreviatura }),
        ...(tipo !== undefined && { tipo }),
        
        // Mapeo de los campos snake_case a camelCase:
        ...(color_identificador !== undefined && { colorIdentificador: color_identificador }),
        ...(horas_semanales !== undefined && { horasSemanales: horas_semanales }),
        ...(duracion_bloque_horas_min !== undefined && { duracionBloqueHorasMin: duracion_bloque_horas_min }),
        ...(duracion_bloque_horas_max !== undefined && { duracionBloqueHorasMax: duracion_bloque_horas_max }),
    };

    // 2. Ejecutar la actualización en la BD
    const result = await this.asignaturaRepository.update(id, updateObject);
    
    if (result.affected === 0) {
      throw new NotFoundException(`Asignatura con ID "${id}" no encontrada.`);
    }

// 3. RECUPERAR el objeto actualizado
    return this.findOne(id);
 }

 // DELETE
  async remove(id: number): Promise<void> {
    const result = await this.asignaturaRepository.delete(id);

  if (result.affected === 0) {
      throw new NotFoundException(`Asignatura con ID "${id}" no encontrada.`);
   }
 }
}