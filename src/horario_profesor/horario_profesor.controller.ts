import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  HttpCode,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { HorarioProfesorService } from './horario_profesor.service';
import { CreateHorarioProfesorDto } from './dto/create-horario_profesor.dto';
import { UpdateHorarioProfesorDto } from './dto/update-horario_profesor.dto';

@ApiTags('horario-profesor')
@Controller('horario-profesor')
export class HorarioProfesorController {
  constructor(private readonly horarioProfesorService: HorarioProfesorService) {}

  // ✅ POST normal (uno solo)
  @Post()
  @HttpCode(201)
  @ApiOperation({ summary: 'Crea un nuevo horario de profesor.' })
  create(@Body() createHorarioProfesorDto: CreateHorarioProfesorDto) {
    return this.horarioProfesorService.create(createHorarioProfesorDto);
  }

  // ✅ POST masivo (bloque)
  @Post('masivo')
  @HttpCode(201)
  @ApiOperation({ summary: 'Crea o reemplaza los horarios de un profesor en bloque.' })
  async createMany(@Body() data: { id_profesor: number; horarios: CreateHorarioProfesorDto[] }) {
    return this.horarioProfesorService.createMany(data);
  }

  // ✅ GET todos
  @Get()
  @ApiOperation({ summary: 'Obtiene todos los horarios de todos los profesores.' })
  findAll() {
    return this.horarioProfesorService.findAll();
  }

  // ✅ GET horarios de un profesor específico
  @Get('profesor/:id_profesor')
  @ApiOperation({ summary: 'Obtiene todos los horarios de un profesor por su ID.' })
  findByProfesor(@Param('id_profesor', ParseIntPipe) id_profesor: number) {
    return this.horarioProfesorService.findByProfesor(id_profesor);
  }

  // ✅ GET por ID (uno solo)
  @Get(':id')
  @ApiOperation({ summary: 'Obtiene un horario específico por su ID.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.horarioProfesorService.findOne(id);
  }

  // ✅ PATCH
  @Patch(':id')
  @ApiOperation({ summary: 'Actualiza un horario existente.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateHorarioProfesorDto: UpdateHorarioProfesorDto,
  ) {
    return this.horarioProfesorService.update(id, updateHorarioProfesorDto);
  }

  // ✅ DELETE
  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Elimina un horario por ID.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.horarioProfesorService.remove(id);
  }
}
