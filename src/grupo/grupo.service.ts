// src/grupo/grupo.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Grupo } from './entities/grupo.entity';
import { CreateGrupoDto } from './dto/create-grupo.dto';
import { UpdateGrupoDto } from './dto/update-grupo.dto';

@Injectable()
export class GrupoService {
  constructor(
    @InjectRepository(Grupo)
    private readonly grupoRepository: Repository<Grupo>,
  ) {}

  // CREATE (Corregido: Mapeo explícito de snake_case a camelCase)
  async create(createGrupoDto: CreateGrupoDto): Promise<Grupo> {
    
    // 1. Desestructurar DTO para manejar los nombres con guion bajo
    const { 
        nombre, abreviatura, grado, 
        id_turno, id_division, tutor_id,
        color_identificador // Campo problemático
    } = createGrupoDto;
    
    // 2. Crear la instancia mapeando los campos del DTO (snake_case) a la Entidad (camelCase)
    const grupo = this.grupoRepository.create({
        nombre, 
        abreviatura, 
        grado,
        id_turno, 
        id_division, 
        tutor_id,
        colorIdentificador: color_identificador, // <-- ¡CORREGIDO!
    });
    
    return this.grupoRepository.save(grupo);
  }

  // READ ALL
    async findAll(): Promise<Grupo[]> {
    return this.grupoRepository.find({
        relations: ['division', 'turno', 'tutor', 'tutor.usuario'], 
    });
    }

  // READ ONE
  async findOne(id: number): Promise<Grupo> {
    const grupo = await this.grupoRepository.findOne({
      where: { id },
      relations: ['turno', 'division', 'tutor'],
    });

    if (!grupo) {
      throw new NotFoundException(`Grupo con ID "${id}" no encontrado.`);
    }
    return grupo;
  }

  // UPDATE (Corregido: Mapeo explícito para evitar fallos en FKs y color)
  async update(id: number, updateGrupoDto: UpdateGrupoDto): Promise<Grupo> {
    
    // 1. Crear el objeto de actualización mapeado
    const { 
        nombre, abreviatura, grado, 
        id_turno, id_division, tutor_id,
        color_identificador, // Campo problemático
        ...rest 
    } = updateGrupoDto;

    const updateObject = {
        // Incluir campos que no requieren mapeo o que se pasan directamente
        ...rest, 
        // Mapear solo si el campo está definido en el DTO (propiedad de PartialType)
        ...(nombre !== undefined && { nombre }),
        ...(abreviatura !== undefined && { abreviatura }),
        // ...
        ...(id_turno !== undefined && { id_turno }), 
        ...(id_division !== undefined && { id_division }),
        ...(tutor_id !== undefined && { tutor_id }),
        // Mapeo del color: DTO.color_identificador -> Entidad.colorIdentificador
        ...(color_identificador !== undefined && { colorIdentificador: color_identificador }), 
    };

    // 2. Ejecutar la actualización en la BD y recargar
    const result = await this.grupoRepository.update(id, updateObject);
    
    if (result.affected === 0) {
      throw new NotFoundException(`Grupo con ID "${id}" no encontrado.`);
    }

    // 3. Devolver la entidad recargada con los nuevos datos
    const updatedGrupo = await this.grupoRepository.findOne({
      where: { id },
      relations: ['turno', 'division', 'tutor'],
    });

    if (!updatedGrupo) {
      throw new NotFoundException(`Grupo con ID "${id}" no encontrado después de actualizar.`);
    }
    return updatedGrupo;
  }

  // DELETE
  async remove(id: number): Promise<void> {
    const result = await this.grupoRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Grupo con ID "${id}" no encontrado.`);
    }
  }
}