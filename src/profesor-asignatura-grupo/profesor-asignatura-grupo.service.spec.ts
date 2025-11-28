import { Test, TestingModule } from '@nestjs/testing';
import { ProfesorAsignaturaGrupoService } from './profesor-asignatura-grupo.service';

describe('ProfesorAsignaturaGrupoService', () => {
  let service: ProfesorAsignaturaGrupoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProfesorAsignaturaGrupoService],
    }).compile();

    service = module.get<ProfesorAsignaturaGrupoService>(ProfesorAsignaturaGrupoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
