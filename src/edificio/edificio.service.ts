// src/edificio/edificio.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Edificio } from './entities/edificio.entity';
import { CreateEdificioDto } from './dto/create-edificio.dto';
import { UpdateEdificioDto } from './dto/update-edificio.dto';

@Injectable()
export class EdificioService {
  constructor(
    @InjectRepository(Edificio)
    private readonly edificioRepository: Repository<Edificio>,
  ) {}

  // CREATE
  async create(createEdificioDto: CreateEdificioDto): Promise<Edificio> {
    const edificio = this.edificioRepository.create(createEdificioDto);
    return this.edificioRepository.save(edificio);
  }

  // READ ALL
  async findAll(): Promise<Edificio[]> {
    return this.edificioRepository.find({
      relations: ['division'], // Carga la información de la división
    });
  }

  // READ ONE
  async findOne(id: number): Promise<Edificio> {
    const edificio = await this.edificioRepository.findOne({
      where: { id },
      relations: ['division', 'aulas'], // Opcionalmente, carga también las aulas
    });

    if (!edificio) {
      throw new NotFoundException(`Edificio con ID "${id}" no encontrado.`);
    }
    return edificio;
  }

  // UPDATE
  async update(id: number, updateEdificioDto: UpdateEdificioDto): Promise<Edificio> {
    const edificio = await this.edificioRepository.findOneBy({ id });

    if (!edificio) {
      throw new NotFoundException(`Edificio con ID "${id}" no encontrado.`);
    }

    this.edificioRepository.merge(edificio, updateEdificioDto);
    return this.edificioRepository.save(edificio);
  }

  // DELETE
  async remove(id: number): Promise<void> {
    const result = await this.edificioRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Edificio con ID "${id}" no encontrado.`);
    }
  }
}