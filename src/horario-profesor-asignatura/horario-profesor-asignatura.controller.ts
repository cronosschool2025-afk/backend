import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { HorarioProfesorAsignaturaService } from './horario-profesor-asignatura.service';
import { CreateHorarioDto } from './dto/create-horario.dto';
import { UpdateHorarioDto } from './dto/update-horario.dto';

@Controller('horario-profesor-asignatura')
export class HorarioProfesorAsignaturaController {
  constructor(private readonly service: HorarioProfesorAsignaturaService) {}

  @Post()
  create(@Body() dto: CreateHorarioDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('grupos/formateados')
  getHorariosGruposFormateados() {
    return this.service.getHorariosGruposFormateados();
  }

  @Get('grupo/:id')
  getHorarioGrupoFormateado(@Param('id') id: string) {
    return this.service.getHorarioGrupoFormateado(+id);
  }

  @Get('grupo/:id/horarios')
  getHorariosPorGrupo(@Param('id') id: string) {
    return this.service.getHorariosPorGrupo(+id);
  }

  @Get('aula/:id')
  getHorariosPorAula(@Param('id') id: string) {
    return this.service.getHorariosPorAula(+id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateHorarioDto) {
    return this.service.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }

  @Put('grupo/:id/publicar')
  publicarHorarioGrupo(
    @Param('id') id: string, 
    @Body('publicado') publicado: boolean
  ) {
    return this.service.publicarHorarioGrupo(+id, publicado);
  }

  @Put('publicar-todos')
  publicarTodosLosHorarios(@Body('publicado') publicado: boolean) {
    return this.service.publicarTodosLosHorarios(publicado);
  }

  @Get('profesores/publicados')
async getHorariosProfesoresPublicados() {
  return this.service.getHorariosProfesoresPublicados();
}

@Get('profesor/:id/publicado')
async getHorarioProfesorPublicado(@Param('id') id: string) {
  return this.service.getHorarioProfesorPublicado(+id);
}
}