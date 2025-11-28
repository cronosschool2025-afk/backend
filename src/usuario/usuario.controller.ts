import { Controller, Get, Put, Param, Body, ParseIntPipe } from '@nestjs/common';
import { UsuarioService } from './usuario.service';

@Controller('usuario')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @Get('perfil/:id')
  async obtenerPerfil(@Param('id', ParseIntPipe) id: number) {
    return this.usuarioService.obtenerPerfil(id);
  }

  @Put('perfil/:id')
  async actualizarPerfil(
    @Param('id', ParseIntPipe) id: number,
    @Body() datosActualizar: any,
  ) {
    return this.usuarioService.actualizarPerfil(id, datosActualizar);
  }
}