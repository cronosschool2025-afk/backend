// src/asignatura/asignatura.controller.ts

import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AsignaturaService } from './asignatura.service';
import { CreateAsignaturaDto } from './dto/create-asignatura.dto';
import { UpdateAsignaturaDto } from './dto/update-asignatura.dto';

@ApiTags('asignaturas') 
@Controller('asignaturas') 
export class AsignaturaController {
  constructor(private readonly asignaturaService: AsignaturaService) {}

  @Post()
  @HttpCode(201) 
  @ApiOperation({ summary: 'Crea una nueva asignatura.' })
  create(@Body() createAsignaturaDto: CreateAsignaturaDto) {
    return this.asignaturaService.create(createAsignaturaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtiene el listado de todas las asignaturas.' })
  findAll() {
    return this.asignaturaService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtiene una asignatura por su ID.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.asignaturaService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualiza campos de una asignatura existente.' })
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateAsignaturaDto: UpdateAsignaturaDto
  ) {
    return this.asignaturaService.update(id, updateAsignaturaDto);
  }

  @Delete(':id')
  @HttpCode(204) 
  @ApiOperation({ summary: 'Elimina una asignatura por su ID.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.asignaturaService.remove(id);
  }
}