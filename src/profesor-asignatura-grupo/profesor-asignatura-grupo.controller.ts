import { Controller, Post, Body, Put, Param, Delete, HttpCode, HttpStatus, Get } from '@nestjs/common';
import { ProfesorAsignaturaGrupoService } from './profesor-asignatura-grupo.service';
import { CreateProfesorAsignaturaGrupoDto } from './dto/create-profesor-asignatura-grupo.dto';
import { UpdateProfesorAsignaturaGrupoDto } from './dto/update-profesor-asignatura-grupo.dto';


@Controller('profesor-asignatura-grupo')
export class ProfesorAsignaturaGrupoController {
  constructor(private readonly pagService: ProfesorAsignaturaGrupoService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createDto: CreateProfesorAsignaturaGrupoDto) {
    return this.pagService.create(createDto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pagService.findOne(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateDto: UpdateProfesorAsignaturaGrupoDto) {
    return this.pagService.update(+id, updateDto);
  }

  
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.pagService.remove(+id);
  }
}