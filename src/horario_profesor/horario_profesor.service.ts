import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HorarioProfesor } from './entities/horario_profesor.entity';
import { CreateHorarioProfesorDto } from './dto/create-horario_profesor.dto';
import { UpdateHorarioProfesorDto } from './dto/update-horario_profesor.dto';

@Injectable()
export class HorarioProfesorService {
  constructor(
    @InjectRepository(HorarioProfesor)
    private readonly horarioProfesorRepository: Repository<HorarioProfesor>,
  ) {}

  // CREATE normal
  async create(createHorarioProfesorDto: CreateHorarioProfesorDto): Promise<HorarioProfesor> {
    const horario = this.horarioProfesorRepository.create(createHorarioProfesorDto);
    return this.horarioProfesorRepository.save(horario);
  }

  // 🔥 CREATE/UPDATE MASIVO CORREGIDO
  async createMany(data: { id_profesor: number; horarios: CreateHorarioProfesorDto[] }) {
    const { id_profesor, horarios } = data;

    // Traer horarios existentes del profesor
    const existentes = await this.horarioProfesorRepository.find({
      where: { id_profesor },
    });

    // Map para buscar rápido (dia-hora)
    const mapaExistentes = new Map(
      existentes.map((h) => [`${h.dia}-${h.hora}`, h])
    );

    const paraActualizar: HorarioProfesor[] = [];
    const paraCrear: HorarioProfesor[] = [];

    for (const horario of horarios) {
      const clave = `${horario.dia}-${horario.hora}`;
      const encontrado = mapaExistentes.get(clave);

      if (encontrado) {
        // Ya existe → solo actualizar si cambió
        if (encontrado.disponible !== horario.disponible) {
          encontrado.disponible = horario.disponible;
          paraActualizar.push(encontrado);
        }
        mapaExistentes.delete(clave);
      } else {
        // Nuevo -> crear
        paraCrear.push(
          this.horarioProfesorRepository.create({
            ...horario,
            id_profesor,
          }),
        );
      }
    }

    // Restantes en el mapa = estaban en BD pero ya no vienen en el front -> eliminar
    const idsParaEliminar = Array.from(mapaExistentes.values()).map((h) => h.id);

    if (paraActualizar.length > 0) {
      await this.horarioProfesorRepository.save(paraActualizar);
    }
    if (paraCrear.length > 0) {
      await this.horarioProfesorRepository.save(paraCrear);
    }
    if (idsParaEliminar.length > 0) {
      await this.horarioProfesorRepository.delete(idsParaEliminar);
    }

    // Retornar horarios finales
    return this.horarioProfesorRepository.find({
      where: { id_profesor },
      relations: ['profesor', 'profesor.usuario'],
    });
  }

  // READ ALL
  async findAll(): Promise<HorarioProfesor[]> {
    return this.horarioProfesorRepository.find({
      relations: ['profesor', 'profesor.usuario'],
    });
  }

  // READ por profesor
  async findByProfesor(id_profesor: number): Promise<HorarioProfesor[]> {
    const horarios = await this.horarioProfesorRepository.find({
      where: { id_profesor },
      relations: ['profesor', 'profesor.usuario'],
    });

    if (!horarios.length) {
      throw new NotFoundException(`No se encontraron horarios para el profesor ID ${id_profesor}.`);
    }

    return horarios;
  }

  // READ ONE
  async findOne(id: number): Promise<HorarioProfesor> {
    const horario = await this.horarioProfesorRepository.findOne({
      where: { id },
      relations: ['profesor', 'profesor.usuario'],
    });

    if (!horario) {
      throw new NotFoundException(`Horario con ID "${id}" no encontrado.`);
    }
    return horario;
  }

  // UPDATE
  async update(id: number, updateHorarioProfesorDto: UpdateHorarioProfesorDto): Promise<HorarioProfesor> {
    const horario = await this.horarioProfesorRepository.findOneBy({ id });

    if (!horario) {
      throw new NotFoundException(`Horario con ID "${id}" no encontrado.`);
    }

    this.horarioProfesorRepository.merge(horario, updateHorarioProfesorDto);
    return this.horarioProfesorRepository.save(horario);
  }

  // DELETE
  async remove(id: number): Promise<void> {
    const result = await this.horarioProfesorRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Horario con ID "${id}" no encontrado.`);
    }
  }
}
