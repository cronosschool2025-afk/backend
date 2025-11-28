// src/grupo/grupo.controller.ts

import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { GrupoService } from './grupo.service';
import { CreateGrupoDto } from './dto/create-grupo.dto';
import { UpdateGrupoDto } from './dto/update-grupo.dto';

@ApiTags('grupos') 
@Controller('grupos') // La ruta base será /grupos
export class GrupoController {
  constructor(private readonly grupoService: GrupoService) {}

  @Post()
  @HttpCode(201) 
  @ApiOperation({ summary: 'Crea un nuevo grupo.' })
  create(@Body() createGrupoDto: CreateGrupoDto) {
    return this.grupoService.create(createGrupoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtiene el listado de todos los grupos.' })
  findAll() {
    return this.grupoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtiene un grupo por su ID.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.grupoService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualiza campos de un grupo existente.' })
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateGrupoDto: UpdateGrupoDto
  ) {
    return this.grupoService.update(id, updateGrupoDto);
  }

  @Delete(':id')
  @HttpCode(204) 
  @ApiOperation({ summary: 'Elimina un grupo por su ID.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.grupoService.remove(id);
  }
}