// src/division/division.controller.ts

import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { DivisionService } from './division.service';
import { CreateDivisionDto } from './dto/create-division.dto';
import { UpdateDivisionDto } from './dto/update-division.dto';
import { Division } from './entities/division.entity';

@ApiTags('divisiones') 
@Controller('divisiones') // La ruta base será /divisiones
export class DivisionController {
  constructor(private readonly divisionService: DivisionService) {}

  @Post()
  @HttpCode(201) 
  @ApiOperation({ summary: 'Crea una nueva división.' })
  create(@Body() createDivisionDto: CreateDivisionDto) {
    return this.divisionService.create(createDivisionDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtiene el listado de todas las divisiones.' })
  findAll() {
    return this.divisionService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtiene una división por su ID.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.divisionService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualiza campos de una división existente.' })
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateDivisionDto: UpdateDivisionDto
  ) {
    return this.divisionService.update(id, updateDivisionDto);
  }

  @Delete(':id')
  @HttpCode(204) 
  @ApiOperation({ summary: 'Elimina una división por su ID.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.divisionService.remove(id);
  }
}