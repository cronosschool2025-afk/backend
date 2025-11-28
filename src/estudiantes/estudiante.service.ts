// src/estudiante/estudiante.service.ts
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Estudiante } from './entities/estudiante.entity';
import { Usuario } from '../auth/entities/usuario.entity';
import { CreateEstudianteDto } from './dto/create-estudiantes.dto';
import { UpdateEstudianteDto } from './dto/update-estudiantes.dto';

@Injectable()
export class EstudianteService {
  constructor(
    @InjectRepository(Estudiante)
    private readonly estudianteRepository: Repository<Estudiante>,

    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  // Crear estudiante y usuario
  async create(dto: CreateEstudianteDto): Promise<any> {
    const usuarioExistente = await this.usuarioRepository.findOne({ where: { correo_electronico: dto.correo_electronico } });
    if (usuarioExistente) throw new ConflictException('Correo ya registrado');

    const hashedPassword = await bcrypt.hash('UTEQ123', 10);
    const nuevoUsuario = this.usuarioRepository.create({
      nombre: dto.nombre,
      apellido_paterno: dto.apellido_paterno || '',
      apellido_materno: dto.apellido_materno || '',
      correo_electronico: dto.correo_electronico,
      contrasena: hashedPassword,
      rol: 'estudiante',
    });
    const usuarioGuardado = await this.usuarioRepository.save(nuevoUsuario);

    const nuevoEstudiante = this.estudianteRepository.create({
      id_usuario: usuarioGuardado.id,
      id_grupo: dto.id_grupo,
      matricula: dto.matricula,
    });
    const estudianteGuardado = await this.estudianteRepository.save(nuevoEstudiante);

    return {
      id_estudiante: estudianteGuardado.id,
      nombre: `${usuarioGuardado.nombre} ${usuarioGuardado.apellido_paterno} ${usuarioGuardado.apellido_materno}`,
      correo: usuarioGuardado.correo_electronico,
      id_grupo: estudianteGuardado.id_grupo,
      matricula: estudianteGuardado.matricula,
    };
  }

  // Obtener todos los estudiantes
  async findAll(): Promise<any[]> {
    const estudiantes = await this.estudianteRepository.find({ relations: ['usuario', 'grupo'] });
    return estudiantes.map(e => ({
      id_estudiante: e.id,
      nombre: `${e.usuario.nombre} ${e.usuario.apellido_paterno} ${e.usuario.apellido_materno}`,
      correo: e.usuario.correo_electronico,
      id_grupo: e.id_grupo,
      matricula: e.matricula,
    }));
  }

  // Obtener un estudiante por ID
  async findOne(id: number): Promise<any> {
    const estudiante = await this.estudianteRepository.findOne({ where: { id }, relations: ['usuario', 'grupo'] });
    if (!estudiante) throw new NotFoundException(`Estudiante con ID ${id} no encontrado`);

    return {
      id_estudiante: estudiante.id,
      nombre: `${estudiante.usuario.nombre} ${estudiante.usuario.apellido_paterno} ${estudiante.usuario.apellido_materno}`,
      correo: estudiante.usuario.correo_electronico,
      id_grupo: estudiante.id_grupo,
      matricula: estudiante.matricula,
    };
  }

  // Actualizar estudiante y usuario
  async update(id: number, dto: UpdateEstudianteDto): Promise<any> {
    const estudiante = await this.estudianteRepository.findOne({ where: { id }, relations: ['usuario'] });
    if (!estudiante) throw new NotFoundException(`Estudiante con ID ${id} no encontrado`);

    // Actualizar usuario
    const usuarioData: any = {};
    if (dto.nombre) usuarioData.nombre = dto.nombre;
    if (dto.apellido_paterno) usuarioData.apellido_paterno = dto.apellido_paterno;
    if (dto.apellido_materno) usuarioData.apellido_materno = dto.apellido_materno;

    if (dto.correo_electronico && dto.correo_electronico !== estudiante.usuario.correo_electronico) {
      const correoExistente = await this.usuarioRepository.findOne({ where: { correo_electronico: dto.correo_electronico } });
      if (correoExistente) throw new ConflictException('Correo ya en uso');
      usuarioData.correo_electronico = dto.correo_electronico;
    }

    if (Object.keys(usuarioData).length) {
      await this.usuarioRepository.update(estudiante.id_usuario, usuarioData);
    }

    // Actualizar estudiante
    if (dto.id_grupo) estudiante.id_grupo = dto.id_grupo;
    if (dto.matricula) estudiante.matricula = dto.matricula;

    const estudianteActualizado = await this.estudianteRepository.save(estudiante);

    return {
      id_estudiante: estudianteActualizado.id,
      nombre: `${estudianteActualizado.usuario.nombre} ${estudianteActualizado.usuario.apellido_paterno} ${estudianteActualizado.usuario.apellido_materno}`,
      correo: estudianteActualizado.usuario.correo_electronico,
      id_grupo: estudianteActualizado.id_grupo,
      matricula: estudianteActualizado.matricula,
    };
  }

  // Eliminar estudiante y usuario
  async remove(id: number): Promise<void> {
    const estudiante = await this.estudianteRepository.findOne({ where: { id }, relations: ['usuario'] });
    if (!estudiante) throw new NotFoundException(`Estudiante con ID ${id} no encontrado`);

    await this.estudianteRepository.delete(id);
    await this.usuarioRepository.delete(estudiante.id_usuario);
  }
}
