// src/periodo/periodo.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Periodo } from './entities/periodo.entity';
import { CreatePeriodoDto } from './dto/create-periodo.dto';
import { UpdatePeriodoDto } from './dto/update-periodo.dto';

@Injectable()
export class PeriodoService {
  constructor(
    @InjectRepository(Periodo)
    private readonly periodoRepository: Repository<Periodo>,
  ) {}

  // CREATE (Requiere mapeo de snake_case a camelCase)
  async create(createPeriodoDto: CreatePeriodoDto): Promise<Periodo> {
    const { nombre, fecha_inicio, fecha_fin, privilegio_default, activo } = createPeriodoDto;

    const periodo = this.periodoRepository.create({
        nombre,
        fechaInicio: fecha_inicio, // Mapeo
        fechaFin: fecha_fin,       // Mapeo
        privilegioDefault: privilegio_default, // Mapeo
        activo
    });
    return this.periodoRepository.save(periodo);
  }

  // READ ALL
  async findAll(): Promise<Periodo[]> {
    return this.periodoRepository.find();
  }

  // READ ONE
  async findOne(id: number): Promise<Periodo> {
    const periodo = await this.periodoRepository.findOneBy({ id }); // <-- Usa 'id'

    if (!periodo) {
      throw new NotFoundException(`Período con ID "${id}" no encontrado.`);
    }
    return periodo;
  }

  // UPDATE
  async update(id: number, updatePeriodoDto: UpdatePeriodoDto): Promise<Periodo> {
    
    // 1. Mapeo explícito para actualizar los campos (snake_case -> camelCase)
    const { nombre, fecha_inicio, fecha_fin, privilegio_default, activo, ...rest } = updatePeriodoDto;
    
    const updateObject = {
        ...rest, 
        // Solo aplicar el mapeo si el campo está presente en el DTO
        ...(nombre !== undefined && { nombre }),
        ...(activo !== undefined && { activo }),
        ...(fecha_inicio !== undefined && { fechaInicio: fecha_inicio }),
        ...(fecha_fin !== undefined && { fechaFin: fecha_fin }),
        ...(privilegio_default !== undefined && { privilegioDefault: privilegio_default }),
    };

    // 2. Ejecutar la actualización en la BD
    const result = await this.periodoRepository.update(id, updateObject);
    
    if (result.affected === 0) {
      throw new NotFoundException(`Período con ID "${id}" no encontrado.`);
    }

    // 3. RECUPERAR el objeto actualizado
    const updatedPeriodo = await this.periodoRepository.findOneBy({ id });

    if (!updatedPeriodo) {
        throw new NotFoundException(`Período con ID "${id}" no encontrado después de actualizar.`);
    }
    return updatedPeriodo;
  }

  // DELETE
  async remove(id: number): Promise<void> {
    const result = await this.periodoRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Período con ID "${id}" no encontrado.`);
    }
  }
}