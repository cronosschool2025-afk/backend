// src/profesor/profesor.service.ts

import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Profesor } from './entities/profesor.entity';
import { Usuario } from '../auth/entities/usuario.entity';
import { CreateProfesorDto } from './dto/create-profesor.dto';
import { UpdateProfesorDto } from './dto/update-profesor.dto';

@Injectable()
export class ProfesorService {
  constructor(
    @InjectRepository(Profesor)
    private readonly profesorRepository: Repository<Profesor>,
    
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  // CREATE - Crea tanto el usuario como el profesor
  async create(createProfesorDto: CreateProfesorDto): Promise<Profesor> {
    // Verificar si el correo ya existe
    const usuarioExistente = await this.usuarioRepository.findOne({
      where: { correo_electronico: createProfesorDto.correo_electronico },
    });

    if (usuarioExistente) {
      throw new ConflictException('El correo electrónico ya está registrado');
    }

    // Hashear la contraseña (puedes usar el correo o un valor por defecto)
    const contrasenaDefault = '12345678'; // O puedes recibirla en el DTO
    const hashedPassword = await bcrypt.hash(contrasenaDefault, 10);

    // Crear usuario
    const nuevoUsuario = this.usuarioRepository.create({
      nombre: createProfesorDto.nombre,
      apellido_paterno: createProfesorDto.apellido_paterno || '',
      apellido_materno: createProfesorDto.apellido_materno || '',
      correo_electronico: createProfesorDto.correo_electronico,
      contrasena: hashedPassword,
      rol: 'profesor',
    });

    const usuarioGuardado = await this.usuarioRepository.save(nuevoUsuario);

    // Crear abreviatura
    const abreviatura = `${createProfesorDto.nombre.charAt(0)}${(createProfesorDto.apellido_paterno || 'X').charAt(0)}${(createProfesorDto.apellido_materno || 'X').charAt(0)}`.toUpperCase();

    // Crear profesor
    const nuevoProfesor = this.profesorRepository.create({
      id_usuario: usuarioGuardado.id,
      abreviatura_nombre: abreviatura,
      color_calendario: '#3abef9',
      telefono: createProfesorDto.telefono,
      titulo: createProfesorDto.titulo,
    });

    return this.profesorRepository.save(nuevoProfesor);
  }

  // READ ALL
  async findAll(): Promise<Profesor[]> {
    return this.profesorRepository.find({
      relations: ['usuario'], 
    });
  }

  // READ ONE
  async findOne(id: number): Promise<Profesor> {
    const profesor = await this.profesorRepository.findOne({
      where: { id },
      relations: ['usuario', 'gruposTutorados', 'horarios'],
    });

    if (!profesor) {
      throw new NotFoundException(`Profesor con ID "${id}" no encontrado.`);
    }
    return profesor;
  }

  // UPDATE - Actualiza tanto profesor como usuario
  async update(id: number, updateProfesorDto: UpdateProfesorDto): Promise<Profesor> {
    const profesor = await this.profesorRepository.findOne({
      where: { id },
      relations: ['usuario'],
    });

    if (!profesor) {
      throw new NotFoundException(`Profesor con ID "${id}" no encontrado.`);
    }

    // Actualizar datos del usuario si existen en el DTO
    if (updateProfesorDto.nombre || updateProfesorDto.correo_electronico || 
        updateProfesorDto.apellido_paterno || updateProfesorDto.apellido_materno) {
      
      // Verificar si el nuevo correo ya existe (si se está cambiando)
      if (updateProfesorDto.correo_electronico && 
          updateProfesorDto.correo_electronico !== profesor.usuario.correo_electronico) {
        const correoExistente = await this.usuarioRepository.findOne({
          where: { correo_electronico: updateProfesorDto.correo_electronico },
        });
        
        if (correoExistente) {
          throw new ConflictException('El correo electrónico ya está en uso');
        }
      }

      const usuarioActualizado = {
        ...(updateProfesorDto.nombre && { nombre: updateProfesorDto.nombre }),
        ...(updateProfesorDto.apellido_paterno && { apellido_paterno: updateProfesorDto.apellido_paterno }),
        ...(updateProfesorDto.apellido_materno && { apellido_materno: updateProfesorDto.apellido_materno }),
        ...(updateProfesorDto.correo_electronico && { correo_electronico: updateProfesorDto.correo_electronico }),
      };

      await this.usuarioRepository.update(profesor.id_usuario, usuarioActualizado);
    }

    // Actualizar datos del profesor
    const profesorActualizado = {
      ...(updateProfesorDto.telefono && { telefono: updateProfesorDto.telefono }),
      ...(updateProfesorDto.titulo && { titulo: updateProfesorDto.titulo }),
    };

    // Actualizar abreviatura si cambió el nombre
    if (updateProfesorDto.nombre || updateProfesorDto.apellido_paterno || updateProfesorDto.apellido_materno) {
      const nombre = updateProfesorDto.nombre || profesor.usuario.nombre;
      const ap_paterno = updateProfesorDto.apellido_paterno || profesor.usuario.apellido_paterno;
      const ap_materno = updateProfesorDto.apellido_materno || profesor.usuario.apellido_materno;
      
      profesorActualizado['abreviatura_nombre'] = 
        `${nombre.charAt(0)}${ap_paterno.charAt(0)}${ap_materno.charAt(0)}`.toUpperCase();
    }

    this.profesorRepository.merge(profesor, profesorActualizado);
    return this.profesorRepository.save(profesor);
  }

  // DELETE - Elimina tanto profesor como usuario
  async remove(id: number): Promise<void> {
    const profesor = await this.profesorRepository.findOne({
      where: { id },
      relations: ['usuario'],
    });

    if (!profesor) {
      throw new NotFoundException(`Profesor con ID "${id}" no encontrado.`);
    }

    const idUsuario = profesor.id_usuario;

    // Eliminar profesor primero (por la relación FK)
    await this.profesorRepository.delete(id);

    // Eliminar usuario
    await this.usuarioRepository.delete(idUsuario);
  }
}