import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProfesorAsignaturaGrupo } from './entities/profesor-asignatura-grupo.entity';
import { CreateProfesorAsignaturaGrupoDto } from './dto/create-profesor-asignatura-grupo.dto';
import { UpdateProfesorAsignaturaGrupoDto } from './dto/update-profesor-asignatura-grupo.dto';

@Injectable()
export class ProfesorAsignaturaGrupoService {
  constructor(
    @InjectRepository(ProfesorAsignaturaGrupo)
    private readonly pagRepository: Repository<ProfesorAsignaturaGrupo>,
  ) {}

  async create(dto: CreateProfesorAsignaturaGrupoDto): Promise<ProfesorAsignaturaGrupo> {
    const newAssignment = this.pagRepository.create(dto);
    return this.pagRepository.save(newAssignment);
  }
  
  async findAll(): Promise<ProfesorAsignaturaGrupo[]> {
    return this.pagRepository.find({
      relations: [
        'grupo', 
        'profesorAsignatura',
        'profesorAsignatura.profesor',
        'profesorAsignatura.profesor.usuario',
        'profesorAsignatura.asignatura',
        'profesorAsignatura.asignatura.division'
      ]
    });
  }
  
  async findOne(id: number): Promise<ProfesorAsignaturaGrupo> {
    const assignment = await this.pagRepository.findOne({ 
      where: { id: id }, 
      relations: [
        'grupo', 
        'profesorAsignatura',
        'profesorAsignatura.profesor',
        'profesorAsignatura.profesor.usuario',
        'profesorAsignatura.asignatura',
        'profesorAsignatura.asignatura.division'
      ], 
    });
    
    if (!assignment) {
      throw new NotFoundException(`Asignación de grupo con ID ${id} no encontrada.`);
    }
    return assignment;
  }
  
  async findAllByProfesorAsignatura(paId: number): Promise<ProfesorAsignaturaGrupo[]> {
    return this.pagRepository.find({ 
      where: { id_profesor_asignatura: paId },
      relations: [
        'grupo', 
        'profesorAsignatura',
        'profesorAsignatura.profesor',
        'profesorAsignatura.profesor.usuario',
        'profesorAsignatura.asignatura',
        'profesorAsignatura.asignatura.division'
      ]
    });
  }

  async update(id: number, dto: UpdateProfesorAsignaturaGrupoDto): Promise<ProfesorAsignaturaGrupo> {
    const result = await this.pagRepository.update(id, dto);
    
    if (result.affected === 0) {
      throw new NotFoundException(`Asignación de grupo con ID ${id} no encontrada para actualizar.`);
    }
    return this.findOne(id); 
  }

  async remove(id: number): Promise<void> {
    const result = await this.pagRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Asignación de grupo con ID ${id} no encontrada para eliminar.`);
    }
  }
}