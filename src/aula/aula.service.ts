// src/aula/aula.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Aula } from './entities/aula.entity'; // La entidad que creamos
import { CreateAulaDto } from './dto/create-aula.dto';
import { UpdateAulaDto } from './dto/update-aula.dto';

@Injectable()
export class AulaService {
  constructor(
    // 1. Inyectar el Repositorio de TypeORM para la entidad Aula
    @InjectRepository(Aula)
    private readonly aulaRepository: Repository<Aula>,
  ) {}

  // --- C: CREATE (Crear una nueva Aula) ---
  async create(createAulaDto: CreateAulaDto): Promise<Aula> {
    // 1. Crear una nueva instancia de la entidad Aula a partir del DTO
    const aula = this.aulaRepository.create(createAulaDto);
    
    // 2. Guardar en la base de datos
    return this.aulaRepository.save(aula);
  }

  // --- R: READ (Buscar todas las Aulas) ---
  async findAll(): Promise<Aula[]> {
    // Buscar todas las aulas, incluyendo los datos del edificio relacionado
    return this.aulaRepository.find({
      relations: ['edificio'], // Carga la propiedad 'edificio' definida en la entidad
    });
  }

  // --- R: READ (Buscar una Aula por ID) ---
  async findOne(id: number): Promise<Aula> {
    const aula = await this.aulaRepository.findOne({
      where: { id },
      relations: ['edificio'], // Carga el edificio para el aula específica
    });

    if (!aula) {
      throw new NotFoundException(`Aula con ID "${id}" no encontrada.`);
    }
    return aula;
  }

  // --- U: UPDATE (Actualizar una Aula) ---
  async update(id: number, updateAulaDto: UpdateAulaDto): Promise<Aula> {
    // 1. Verificar si el aula existe
    const aula = await this.aulaRepository.findOneBy({ id });

    if (!aula) {
      throw new NotFoundException(`Aula con ID "${id}" no encontrada.`);
    }

    // 2. Aplicar los cambios del DTO (solo los campos proporcionados)
    // El método .merge() de TypeORM es ideal para DTOs parciales
    this.aulaRepository.merge(aula, updateAulaDto);

    // 3. Guardar los cambios
    return this.aulaRepository.save(aula);
  }

  // --- D: DELETE (Eliminar una Aula) ---
  async remove(id: number): Promise<void> {
    const result = await this.aulaRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Aula con ID "${id}" no encontrada.`);
    }
  }
}