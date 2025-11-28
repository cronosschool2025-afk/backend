import { Test, TestingModule } from '@nestjs/testing';
import { ProfesorAsignaturaController } from './profesor_asignatura.controller';

describe('ProfesorAsignaturaController', () => {
  let controller: ProfesorAsignaturaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProfesorAsignaturaController],
    }).compile();

    controller = module.get<ProfesorAsignaturaController>(ProfesorAsignaturaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
