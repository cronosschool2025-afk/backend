// src/periodo/periodo.controller.ts

import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PeriodoService } from './periodo.service';
import { CreatePeriodoDto } from './dto/create-periodo.dto';
import { UpdatePeriodoDto } from './dto/update-periodo.dto';

@ApiTags('periodos') 
@Controller('periodos') // La ruta base será /periodos
export class PeriodoController {
  constructor(private readonly periodoService: PeriodoService) {}

  @Post()
  @HttpCode(201) 
  @ApiOperation({ summary: 'Crea un nuevo período académico.' })
  create(@Body() createPeriodoDto: CreatePeriodoDto) {
    return this.periodoService.create(createPeriodoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtiene el listado de todos los períodos.' })
  findAll() {
    return this.periodoService.findAll();
  }

  @Get(':id') // <-- Ruta corregida a ':id'
  @ApiOperation({ summary: 'Obtiene un período por su ID.' })
  findOne(@Param('id', ParseIntPipe) id: number) { // <-- Parámetro corregido a 'id'
    return this.periodoService.findOne(id);
  }

  @Patch(':id') // <-- Ruta corregida a ':id'
  @ApiOperation({ summary: 'Actualiza campos de un período existente.' })
  update(
    @Param('id', ParseIntPipe) id: number, // <-- Parámetro corregido a 'id'
    @Body() updatePeriodoDto: UpdatePeriodoDto
  ) {
    return this.periodoService.update(id, updatePeriodoDto);
  }

  @Delete(':id') // <-- Ruta corregida a ':id'
  @HttpCode(204) 
  @ApiOperation({ summary: 'Elimina un período por su ID.' })
  remove(@Param('id', ParseIntPipe) id: number) { // <-- Parámetro corregido a 'id'
    return this.periodoService.remove(id);
  }
}