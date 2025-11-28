// src/turno/turno.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Turno } from './entities/turno.entity';
import { CreateTurnoDto } from './dto/create-turno.dto';
import { UpdateTurnoDto } from './dto/update-turno.dto';

@Injectable()
export class TurnoService {
  constructor(
    @InjectRepository(Turno)
    private readonly turnoRepository: Repository<Turno>,
  ) {}

  // CREATE (Mapeo explícito OK)
  async create(createTurnoDto: CreateTurnoDto): Promise<Turno> {
    const { 
        nombre, 
        dia_inicio, 
        dia_fin, 
        hora_inicio, 
        hora_fin 
    } = createTurnoDto;
    
    const turno = this.turnoRepository.create({
        nombre,
        diaInicio: dia_inicio,
        diaFin: dia_fin,
        horaInicio: hora_inicio,
        horaFin: hora_fin,
    });
    
    return this.turnoRepository.save(turno);
  }

  // READ ALL
  async findAll(): Promise<Turno[]> {
    return this.turnoRepository.find();
  }

  // READ ONE
  async findOne(id: number): Promise<Turno> {
    const turno = await this.turnoRepository.findOneBy({ id });

    if (!turno) {
      throw new NotFoundException(`Turno con ID "${id}" no encontrado.`);
    }
    return turno;
  }

  // UPDATE (Corregido: Mapeo explícito y Recarga de la Entidad)
  async update(id: number, updateTurnoDto: UpdateTurnoDto): Promise<Turno> {
    
    // 1. Mapear DTO (snake_case) a un objeto de actualización (camelCase)
    // Esto asegura que la hora_fin se escriba correctamente en la base de datos.
    const { nombre, dia_inicio, dia_fin, hora_inicio, hora_fin, ...rest } = updateTurnoDto;
    
    const updateObject = {
        ...rest, 
        // Solo mapeamos si el campo está presente en el DTO
        ...(nombre !== undefined && { nombre }),
        ...(dia_inicio !== undefined && { diaInicio: dia_inicio }),
        ...(dia_fin !== undefined && { diaFin: dia_fin }),
        ...(hora_inicio !== undefined && { horaInicio: hora_inicio }),
        ...(hora_fin !== undefined && { horaFin: hora_fin }), // ¡El campo que te fallaba!
    };

    // 2. Ejecutar la actualización en la BD
    // Usamos .update() para aplicar los cambios eficientemente
    const result = await this.turnoRepository.update(id, updateObject);
    
    if (result.affected === 0) {
      throw new NotFoundException(`Turno con ID "${id}" no encontrado.`);
    }

    // 3. RECUPERAR el objeto actualizado. 
    // Esto garantiza que la respuesta devuelva el valor de 14:30:00.
    const updatedTurno = await this.turnoRepository.findOneBy({ id });

    if (!updatedTurno) {
        throw new NotFoundException(`Turno con ID "${id}" no encontrado después de actualizar.`);
    }
    return updatedTurno;
  }

  // DELETE
  async remove(id: number): Promise<void> {
    const result = await this.turnoRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Turno con ID "${id}" no encontrado.`);
    }
  }
}