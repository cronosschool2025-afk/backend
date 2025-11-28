// src/aula/aula.controller.ts

import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AulaService } from './aula.service';
import { CreateAulaDto } from './dto/create-aula.dto';
import { UpdateAulaDto } from './dto/update-aula.dto';
import { Aula } from './entities/aula.entity';

@ApiTags('aulas') // Etiqueta para agrupar endpoints en Swagger
@Controller('aulas') // La ruta base será /aulas
export class AulaController {
  constructor(private readonly aulaService: AulaService) {}

  // --- C: CREATE (POST /aulas) ---
  @Post()
  @HttpCode(201) // Código de respuesta HTTP 201 Created
  @ApiOperation({ summary: 'Crea una nueva aula.' })
  @ApiResponse({ status: 201, description: 'Aula creada con éxito.', type: Aula })
  create(@Body() createAulaDto: CreateAulaDto) {
    return this.aulaService.create(createAulaDto);
  }

  // --- R: READ (GET /aulas) ---
  @Get()
  @ApiOperation({ summary: 'Obtiene el listado de todas las aulas.' })
  @ApiResponse({ status: 200, description: 'Listado de aulas.', type: [Aula] })
  findAll() {
    return this.aulaService.findAll();
  }

  // --- R: READ (GET /aulas/:id) ---
  @Get(':id')
  @ApiOperation({ summary: 'Obtiene un aula por su ID.' })
  @ApiResponse({ status: 200, description: 'Aula encontrada.', type: Aula })
  @ApiResponse({ status: 404, description: 'Aula no encontrada.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    // ParseIntPipe convierte el string del parámetro de la ruta a un número
    return this.aulaService.findOne(id);
  }

  // --- U: UPDATE (PATCH /aulas/:id) ---
  @Patch(':id')
  @ApiOperation({ summary: 'Actualiza campos de un aula existente.' })
  @ApiResponse({ status: 200, description: 'Aula actualizada con éxito.', type: Aula })
  @ApiResponse({ status: 404, description: 'Aula no encontrada.' })
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateAulaDto: UpdateAulaDto
  ) {
    return this.aulaService.update(id, updateAulaDto);
  }

  // --- D: DELETE (DELETE /aulas/:id) ---
  @Delete(':id')
  @HttpCode(204) // Código de respuesta HTTP 204 No Content para eliminaciones exitosas
  @ApiOperation({ summary: 'Elimina un aula por su ID.' })
  @ApiResponse({ status: 204, description: 'Aula eliminada con éxito.' })
  @ApiResponse({ status: 404, description: 'Aula no encontrada.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.aulaService.remove(id);
  }
}