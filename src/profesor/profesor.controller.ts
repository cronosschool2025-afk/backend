// src/profesor/profesor.controller.ts

import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ProfesorService } from './profesor.service';
import { CreateProfesorDto } from './dto/create-profesor.dto';
import { UpdateProfesorDto } from './dto/update-profesor.dto';

@ApiTags('profesores') 
@Controller('profesores') 
export class ProfesorController {
  constructor(private readonly profesorService: ProfesorService) {}

  @Post()
  @HttpCode(201) 
  @ApiOperation({ summary: 'Crea un nuevo registro de profesor.' })
  create(@Body() createProfesorDto: CreateProfesorDto) {
    return this.profesorService.create(createProfesorDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtiene el listado de todos los profesores.' })
  findAll() {
    return this.profesorService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtiene un profesor por su ID.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.profesorService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualiza campos de un profesor existente.' })
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateProfesorDto: UpdateProfesorDto
  ) {
    return this.profesorService.update(id, updateProfesorDto);
  }

  @Delete(':id')
  @HttpCode(204) 
  @ApiOperation({ summary: 'Elimina un profesor por su ID.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.profesorService.remove(id);
  }
}