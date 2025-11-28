import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from '../auth/entities/usuario.entity';
import { Profesor } from '../profesor/entities/profesor.entity';
import { Estudiante } from '../estudiantes/entities/estudiante.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepository: Repository<Usuario>,
  ) {}

  async obtenerPerfil(id: number) {
    const usuario = await this.usuarioRepository.findOne({
      where: { id },
      relations: ['profesor', 'estudiante', 'estudiante.grupo'],
    });

    if (!usuario) throw new NotFoundException('Usuario no encontrado');

    let extra: Profesor | Estudiante | null = null;

    if (usuario.rol === 'profesor' && usuario.profesor) {
      extra = usuario.profesor;
    }

    if (usuario.rol === 'estudiante' && usuario.estudiante) {
      extra = usuario.estudiante;
    }

    return {
      usuario: {
        ...usuario,
        passwordVisible: '********', 
      },
      extra,
    };
  }

  async actualizarPerfil(id: number, datosActualizar: any) {
    const usuario = await this.usuarioRepository.findOne({
      where: { id },
    });

    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado');
    }

    // Validar que el correo no esté en uso por otro usuario
    if (datosActualizar.correo_electronico && datosActualizar.correo_electronico !== usuario.correo_electronico) {
      const correoExistente = await this.usuarioRepository.findOne({
        where: { correo_electronico: datosActualizar.correo_electronico },
      });

      if (correoExistente) {
        throw new BadRequestException('El correo electrónico ya está en uso');
      }
    }

    // Actualizar campos básicos
    if (datosActualizar.nombre) usuario.nombre = datosActualizar.nombre;
    if (datosActualizar.apellido_paterno) usuario.apellido_paterno = datosActualizar.apellido_paterno;
    if (datosActualizar.apellido_materno !== undefined) usuario.apellido_materno = datosActualizar.apellido_materno;
    if (datosActualizar.correo_electronico) usuario.correo_electronico = datosActualizar.correo_electronico;

    // Si se proporciona una nueva contraseña, hashearla
    if (datosActualizar.password) {
      const salt = await bcrypt.genSalt(10);
      usuario.contrasena = await bcrypt.hash(datosActualizar.password, salt);
    }

    await this.usuarioRepository.save(usuario);

    return {
      mensaje: 'Perfil actualizado correctamente',
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        apellido_paterno: usuario.apellido_paterno,
        apellido_materno: usuario.apellido_materno,
        correo_electronico: usuario.correo_electronico,
        rol: usuario.rol,
      },
    };
  }
}