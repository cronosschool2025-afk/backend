// src/turno/turno.controller.ts

import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { TurnoService } from './turno.service';
import { CreateTurnoDto } from './dto/create-turno.dto';
import { UpdateTurnoDto } from './dto/update-turno.dto';

@ApiTags('turnos') 
@Controller('turnos') // La ruta base será /turnos
export class TurnoController {
  constructor(private readonly turnoService: TurnoService) {}

  @Post()
  @HttpCode(201) 
  @ApiOperation({ summary: 'Crea un nuevo turno.' })
  create(@Body() createTurnoDto: CreateTurnoDto) {
    return this.turnoService.create(createTurnoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtiene el listado de todos los turnos.' })
  findAll() {
    return this.turnoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtiene un turno por su ID.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.turnoService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualiza campos de un turno existente.' })
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateTurnoDto: UpdateTurnoDto
  ) {
    return this.turnoService.update(id, updateTurnoDto);
  }

  @Delete(':id')
  @HttpCode(204) 
  @ApiOperation({ summary: 'Elimina un turno por su ID.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.turnoService.remove(id);
  }
}