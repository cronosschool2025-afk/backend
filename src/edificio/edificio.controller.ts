// src/edificio/edificio.controller.ts

import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EdificioService } from './edificio.service';
import { CreateEdificioDto } from './dto/create-edificio.dto';
import { UpdateEdificioDto } from './dto/update-edificio.dto';
import { Edificio } from './entities/edificio.entity';

@ApiTags('edificios') 
@Controller('edificios') // La ruta base será /edificios
export class EdificioController {
  constructor(private readonly edificioService: EdificioService) {}

  @Post()
  @HttpCode(201) 
  @ApiOperation({ summary: 'Crea un nuevo edificio.' })
  create(@Body() createEdificioDto: CreateEdificioDto) {
    return this.edificioService.create(createEdificioDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtiene el listado de todos los edificios.' })
  findAll() {
    return this.edificioService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtiene un edificio por su ID.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.edificioService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualiza campos de un edificio existente.' })
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateEdificioDto: UpdateEdificioDto
  ) {
    return this.edificioService.update(id, updateEdificioDto);
  }

  @Delete(':id')
  @HttpCode(204) 
  @ApiOperation({ summary: 'Elimina un edificio por su ID.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.edificioService.remove(id);
  }
}