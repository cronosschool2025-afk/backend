import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProfesorAula } from './entities/profesor-aula.entity';
import { CreateProfesorAulaDto } from './dto/create-profesor-aula.dto';
import { UpdateProfesorAulaDto } from './dto/update-profesor-aula.dto';

@Injectable()
export class ProfesorAulaService {
  constructor(
    @InjectRepository(ProfesorAula)
    private readonly profesorAulaRepo: Repository<ProfesorAula>,
  ) {}

  create(dto: CreateProfesorAulaDto) {
    const nuevo = this.profesorAulaRepo.create(dto);
    return this.profesorAulaRepo.save(nuevo);
  }

  findAll() {
    return this.profesorAulaRepo.find({
      relations: ['profesor', 'profesor.usuario', 'aula', 'aula.edificio'], // ← Agregado aula.edificio
    });
  }

  async findOne(id: number) {
    const registro = await this.profesorAulaRepo.findOne({
      where: { id: id },
      relations: ['profesor', 'profesor.usuario', 'aula', 'aula.edificio'], // ← Agregado aula.edificio
    });

    if (!registro) throw new NotFoundException('Registro no encontrado');

    return registro;
  }

  async update(id: number, dto: UpdateProfesorAulaDto) {
    const registro = await this.findOne(id);
    Object.assign(registro, dto);
    return this.profesorAulaRepo.save(registro);
  }

  async remove(id: number) {
    const registro = await this.findOne(id);
    return this.profesorAulaRepo.remove(registro);
  }
}