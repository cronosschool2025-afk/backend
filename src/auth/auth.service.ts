import { Injectable, ConflictException, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { Usuario } from './entities/usuario.entity';
import { Profesor } from '../profesor/entities/profesor.entity';
import { Estudiante } from '../estudiantes/entities/estudiante.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,

    @InjectRepository(Profesor)
    private readonly profesorRepository: Repository<Profesor>,

    @InjectRepository(Estudiante)
    private readonly estudianteRepository: Repository<Estudiante>,

    private readonly jwtService: JwtService,
  ) {}

  async registro(datos: {
    nombre: string;
    apellido_paterno: string;
    apellido_materno: string;
    correo_electronico: string;
    contrasena: string;
    telefono?: string; 
    titulo?: string;
    id_grupo?: number;
  }) {
    try {
      const usuarioExistente = await this.usuarioRepository.findOne({
        where: { correo_electronico: datos.correo_electronico },
      });

      if (usuarioExistente) {
        throw new ConflictException('El correo electrónico ya está registrado');
      }

      const emailPart = datos.correo_electronico.split('@')[0];
      const soloNumeros = /^\d+$/.test(emailPart);
      const rol = soloNumeros ? 'estudiante' : 'profesor';

      if (rol === 'profesor' && (!datos.telefono || !datos.titulo)) {
        throw new BadRequestException('Se requiere teléfono y título para registrar un profesor');
      }

      if (rol === 'estudiante' && !datos.id_grupo) {
        throw new BadRequestException('Se requiere seleccionar un grupo para registrar un estudiante');
      }

      const hashedPassword = await bcrypt.hash(datos.contrasena, 10);

      const nuevoUsuario = this.usuarioRepository.create({
        nombre: datos.nombre,
        apellido_paterno: datos.apellido_paterno,
        apellido_materno: datos.apellido_materno,
        correo_electronico: datos.correo_electronico,
        contrasena: hashedPassword,
        rol,
      });

      const usuarioGuardado = await this.usuarioRepository.save(nuevoUsuario);

      let id_rol: number | null = null;

      if (rol === 'profesor') {
        const abreviatura = `${datos.nombre.charAt(0)}${datos.apellido_paterno.charAt(0)}${datos.apellido_materno.charAt(0)}`.toUpperCase();

        const nuevoProfesor = this.profesorRepository.create({
          id_usuario: usuarioGuardado.id,
          abreviatura_nombre: abreviatura,
          color_calendario: '#3abef9',
          telefono: datos.telefono,
          titulo: datos.titulo,
        });

        const profesorGuardado = await this.profesorRepository.save(nuevoProfesor);
        id_rol = profesorGuardado.id;

      } else if (rol === 'estudiante') {
        const matricula = datos.correo_electronico.split('@')[0];

        const nuevoEstudiante = this.estudianteRepository.create({
          id_usuario: usuarioGuardado.id,
          matricula,
          id_grupo: datos.id_grupo,
        });

        const estudianteGuardado = await this.estudianteRepository.save(nuevoEstudiante);
        id_rol = estudianteGuardado.id;
      }

      const payload = { sub: usuarioGuardado.id, rol: usuarioGuardado.rol };
      const token = await this.jwtService.signAsync(payload);

      return {
        id: usuarioGuardado.id,
        id_rol,
        nombre: usuarioGuardado.nombre,
        correo_electronico: usuarioGuardado.correo_electronico,
        rol: usuarioGuardado.rol,
        token,
      };
    } catch (error) {
      // Re-lanzar errores conocidos
      if (error instanceof ConflictException || 
          error instanceof BadRequestException || 
          error instanceof UnauthorizedException) {
        throw error;
      }
      // Para errores desconocidos
      throw new BadRequestException('Error al procesar el registro');
    }
  }

  async login(datos: { correo_electronico: string; contrasena: string }) {
    try {
      const usuario = await this.usuarioRepository.findOne({
        where: { correo_electronico: datos.correo_electronico },
      });

      if (!usuario) {
        throw new UnauthorizedException('Usuario no encontrado');
      }

      const passwordValido = await bcrypt.compare(datos.contrasena, usuario.contrasena);
      if (!passwordValido) {
        throw new UnauthorizedException('Contraseña incorrecta');
      }

      let id_rol: number | null = null;

      if (usuario.rol === 'profesor') {
        const profesor = await this.profesorRepository.findOne({
          where: { id_usuario: usuario.id },
        });
        id_rol = profesor ? profesor.id : null;

      } else if (usuario.rol === 'estudiante') {
        const estudiante = await this.estudianteRepository.findOne({
          where: { id_usuario: usuario.id },
        });
        id_rol = estudiante ? estudiante.id : null;

      } else if (usuario.rol === 'admin') {
        id_rol = null;
      }

      const payload = { sub: usuario.id, rol: usuario.rol };
      const token = await this.jwtService.signAsync(payload);

      return {
        id: usuario.id,
        id_rol,
        nombre: usuario.nombre,
        correo_electronico: usuario.correo_electronico,
        rol: usuario.rol,
        token,
      };
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new BadRequestException('Error al procesar el login');
    }
  }

  async validarToken(token: string) {
    try {
      const payload = await this.jwtService.verifyAsync(token);

      const usuario = await this.usuarioRepository.findOne({
        where: { id: payload.sub },
      });

      if (!usuario) {
        throw new UnauthorizedException('Token inválido');
      }

      return {
        id: usuario.id,
        nombre: usuario.nombre,
        correo_electronico: usuario.correo_electronico,
        rol: usuario.rol,
      };
    } catch {
      throw new UnauthorizedException('Token inválido o expirado');
    }
  }
}