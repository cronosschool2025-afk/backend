import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { Usuario } from './entities/usuario.entity';
import { Profesor } from '../profesor/entities/profesor.entity';
import { Estudiante } from '../estudiantes/entities/estudiante.entity';


@Module({
  imports: [
    TypeOrmModule.forFeature([Usuario, Profesor, Estudiante]),

    // 👇 Aquí se registra JwtModule
    JwtModule.register({
      global: true, // Disponible en toda la app
      secret: process.env.JWT_SECRET || 'cronos', // clave secreta
      signOptions: { expiresIn: '1h' }, // duración del token
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}
