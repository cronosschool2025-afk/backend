// src/division/division.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Division } from './entities/division.entity';
import { CreateDivisionDto } from './dto/create-division.dto';
import { UpdateDivisionDto } from './dto/update-division.dto';

@Injectable()
export class DivisionService {
  constructor(
    @InjectRepository(Division)
    private readonly divisionRepository: Repository<Division>,
  ) {}

  // CREATE
  async create(createDivisionDto: CreateDivisionDto): Promise<Division> {
    const division = this.divisionRepository.create(createDivisionDto);
    return this.divisionRepository.save(division);
  }

  // READ ALL
  async findAll(): Promise<Division[]> {
    // Busca todas las divisiones, opcionalmente cargando relaciones si las necesitas
    return this.divisionRepository.find();
  }

  // READ ONE
  async findOne(id: number): Promise<Division> {
    const division = await this.divisionRepository.findOneBy({ id });

    if (!division) {
      throw new NotFoundException(`División con ID "${id}" no encontrada.`);
    }
    return division;
  }

  // UPDATE
  async update(id: number, updateDivisionDto: UpdateDivisionDto): Promise<Division> {
    const division = await this.divisionRepository.findOneBy({ id });

    if (!division) {
      throw new NotFoundException(`División con ID "${id}" no encontrada.`);
    }

    this.divisionRepository.merge(division, updateDivisionDto);
    return this.divisionRepository.save(division);
  }

  // DELETE
  async remove(id: number): Promise<void> {
    const result = await this.divisionRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`División con ID "${id}" no encontrada.`);
    }
  }
}