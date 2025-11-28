import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProfesorAsignaturaService } from './profesor_asignatura.service';
import { CreateProfesorAsignaturaDto } from './dto/create-profesor-asignatura.dto';
import { UpdateProfesorAsignaturaDto } from './dto/update-profesor-asignatura.dto';

@Controller('profesor-asignatura')
export class ProfesorAsignaturaController {
  constructor(private readonly profesorAsignaturaService: ProfesorAsignaturaService) {}

  @Post()
  create(@Body() createDto: CreateProfesorAsignaturaDto) {
    return this.profesorAsignaturaService.create(createDto);
  }

  @Get()
  findAll() {
    return this.profesorAsignaturaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.profesorAsignaturaService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDto: UpdateProfesorAsignaturaDto) {
    return this.profesorAsignaturaService.update(+id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.profesorAsignaturaService.remove(+id);
  }
}