import { Test, TestingModule } from '@nestjs/testing';
import { ProfesorAsignaturaGrupoController } from './profesor-asignatura-grupo.controller';
import { ProfesorAsignaturaGrupoService } from './profesor-asignatura-grupo.service';

describe('ProfesorAsignaturaGrupoController', () => {
  let controller: ProfesorAsignaturaGrupoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProfesorAsignaturaGrupoController],
      providers: [ProfesorAsignaturaGrupoService],
    }).compile();

    controller = module.get<ProfesorAsignaturaGrupoController>(ProfesorAsignaturaGrupoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
