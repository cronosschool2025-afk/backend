import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HorarioProfesorAsignatura } from './entities/horario-profesor-asignatura.entity';
import { CreateHorarioDto } from './dto/create-horario.dto';
import { UpdateHorarioDto } from './dto/update-horario.dto';

@Injectable()
export class HorarioProfesorAsignaturaService {
  constructor(
    @InjectRepository(HorarioProfesorAsignatura)
    private repo: Repository<HorarioProfesorAsignatura>,
  ) {}

  create(dto: CreateHorarioDto) {
    const nuevo = this.repo.create(dto);
    return this.repo.save(nuevo);
  }

  findAll() {
    return this.repo.find();
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id } });
  }

  update(id: number, dto: UpdateHorarioDto) {
    return this.repo.update({ id }, dto);
  }

  remove(id: number) {
    return this.repo.delete({ id });
  }

  getHorariosPorGrupo(id_grupo: number) {
    return this.repo.find({ where: { id_grupo } });
  }

  getHorariosPorAula(id_aula: number) {
    return this.repo.find({ where: { id_aula } });
  }

  // NUEVO: Publicar horarios de un grupo específico
  async publicarHorarioGrupo(id_grupo: number, publicado: boolean) {
    try {
      const result = await this.repo.query(
        `UPDATE horario_clases SET publicado = $1 WHERE id_grupo = $2`,
        [publicado, id_grupo]
      );
      return { 
        success: true, 
        id_grupo, 
        publicado,
        message: `Horario del grupo ${publicado ? 'publicado' : 'despublicado'} correctamente`
      };
    } catch (error) {
      throw new Error('Error al actualizar estado de publicación: ' + error.message);
    }
  }

  // NUEVO: Publicar todos los horarios
  async publicarTodosLosHorarios(publicado: boolean) {
    try {
      const result = await this.repo.query(
        `UPDATE horario_clases SET publicado = $1`,
        [publicado]
      );
      return { 
        success: true, 
        publicado,
        message: `Todos los horarios ${publicado ? 'publicados' : 'despublicados'} correctamente`
      };
    } catch (error) {
      throw new Error('Error al actualizar todos los horarios: ' + error.message);
    }
  }

  private getDiaNombre(dia: number | string): string {
    const num = Number(dia);
    const dias: Record<number, string> = {
      1: 'Lunes',
      2: 'Martes',
      3: 'Miércoles',
      4: 'Jueves',
      5: 'Viernes',
      6: 'Sábado',
      7: 'Domingo'
    };
    return dias[num] ?? 'Día inválido';
  }

  private formatearHora(hora: string): string {
    if (!hora) return '00:00';
    return hora.substring(0, 5);
  }

  async getHorariosGruposFormateados() {
    try {
      const query = `
        SELECT 
          h.id,
          h.id_profesor_asignatura,
          h.id_grupo,
          h.id_aula,
          h.dia,
          h.hora::text as hora,
          h.publicado,

          -- GRUPO
          g.nombre as grupo_nombre,
          g.color_identificador as grupo_color,
          g.tutor_id,
          
          -- TUTOR
          u_tutor.nombre as tutor_nombre,
          u_tutor.apellido_paterno as tutor_apellido_paterno,
          u_tutor.apellido_materno as tutor_apellido_materno,

          -- MATERIA
          a_mat.nombre as materia_nombre,
          a_mat.color_identificador as materia_color,

          -- PROFESOR
          u_profesor.nombre as profesor_nombre,
          u_profesor.apellido_paterno as profesor_apellido_paterno,
          u_profesor.apellido_materno as profesor_apellido_materno,

          -- AULA
          aula.nombre as aula_nombre,
          e.nombre as edificio_nombre

        FROM horario_clases h
        LEFT JOIN grupo g ON h.id_grupo = g.id
        LEFT JOIN profesor p_tutor ON g.tutor_id = p_tutor.id
        LEFT JOIN usuario u_tutor ON p_tutor.id_usuario = u_tutor.id
        LEFT JOIN profesor_asignatura pa ON h.id_profesor_asignatura = pa.id
        LEFT JOIN asignatura a_mat ON pa.id_asignatura = a_mat.id
        LEFT JOIN profesor p_profesor ON pa.id_profesor = p_profesor.id
        LEFT JOIN usuario u_profesor ON p_profesor.id_usuario = u_profesor.id
        LEFT JOIN aula ON h.id_aula = aula.id
        LEFT JOIN edificio e ON aula.id_edificio = e.id
        ORDER BY h.id_grupo, h.dia, h.hora
      `;

      const horarios = await this.repo.query(query);

      if (!horarios || horarios.length === 0) {
        return [];
      }

      const gruposMap = new Map();

      for (const horario of horarios) {
        const grupoId = horario.id_grupo;

        if (!gruposMap.has(grupoId)) {
          const tutorNombre = horario.tutor_nombre
            ? `${horario.tutor_nombre} ${horario.tutor_apellido_paterno || ''} ${horario.tutor_apellido_materno || ''}`.trim()
            : 'Sin asignar';

          gruposMap.set(grupoId, {
            id: grupoId,
            nombre: horario.grupo_nombre || 'Sin nombre',
            color: horario.grupo_color || '#CCCCCC',
            tutor: tutorNombre,
            publicado: horario.publicado || false,
            data: {
              'Lunes': {},
              'Martes': {},
              'Miércoles': {},
              'Jueves': {},
              'Viernes': {},
              'Sábado': {},
              'Domingo': {}
            }
          });
        }

        const grupo = gruposMap.get(grupoId);

        const diaNombre = this.getDiaNombre(horario.dia);
        const hora = this.formatearHora(horario.hora);

        const profesorNombre = horario.profesor_nombre
          ? `${horario.profesor_nombre} ${horario.profesor_apellido_paterno || ''} ${horario.profesor_apellido_materno || ''}`.trim()
          : 'Sin profesor';

        grupo.data[diaNombre][hora] = {
          materia: horario.materia_nombre || 'Sin materia',
          profesor: profesorNombre,
          aula: horario.aula_nombre || 'N/A',
          edificio: horario.edificio_nombre || 'N/A',
          colorMateria: horario.materia_color || '#AAAAAA',
          colorGrupo: grupo.color
        };
      }

      return Array.from(gruposMap.values());

    } catch (error) {
      throw new Error('Error al procesar los horarios: ' + error.message);
    }
  }
  
  async getHorarioGrupoFormateado(id_grupo: number) {
    try {
      const query = `
        SELECT 
          h.id,
          h.id_profesor_asignatura,
          h.id_grupo,
          h.id_aula,
          h.dia,
          h.hora::text as hora,
          h.publicado,

          g.nombre as grupo_nombre,
          g.color_identificador as grupo_color,
          g.tutor_id,

          u_tutor.nombre as tutor_nombre,
          u_tutor.apellido_paterno as tutor_apellido_paterno,
          u_tutor.apellido_materno as tutor_apellido_materno,

          a_mat.nombre as materia_nombre,
          a_mat.color_identificador as materia_color,

          u_profesor.nombre as profesor_nombre,
          u_profesor.apellido_paterno as profesor_apellido_paterno,
          u_profesor.apellido_materno as profesor_apellido_materno,

          aula.nombre as aula_nombre,
          e.nombre as edificio_nombre

        FROM horario_clases h
        LEFT JOIN grupo g ON h.id_grupo = g.id
        LEFT JOIN profesor p_tutor ON g.tutor_id = p_tutor.id
        LEFT JOIN usuario u_tutor ON p_tutor.id_usuario = u_tutor.id
        LEFT JOIN profesor_asignatura pa ON h.id_profesor_asignatura = pa.id
        LEFT JOIN asignatura a_mat ON pa.id_asignatura = a_mat.id
        LEFT JOIN profesor p_profesor ON pa.id_profesor = p_profesor.id
        LEFT JOIN usuario u_profesor ON p_profesor.id_usuario = u_profesor.id
        LEFT JOIN aula ON h.id_aula = aula.id
        LEFT JOIN edificio e ON aula.id_edificio = e.id
        WHERE h.id_grupo = $1
        ORDER BY h.dia, h.hora
      `;

      const horarios = await this.repo.query(query, [id_grupo]);

      if (!horarios || horarios.length === 0) {
        return null;
      }

      const tutorNombre = horarios[0].tutor_nombre
        ? `${horarios[0].tutor_nombre} ${horarios[0].tutor_apellido_paterno || ''} ${horarios[0].tutor_apellido_materno || ''}`.trim()
        : 'Sin asignar';

      const grupo = {
        id: id_grupo,
        nombre: horarios[0].grupo_nombre,
        color: horarios[0].grupo_color || '#CCCCCC',
        tutor: tutorNombre,
        publicado: horarios[0].publicado || false,
        data: {
          'Lunes': {},
          'Martes': {},
          'Miércoles': {},
          'Jueves': {},
          'Viernes': {},
          'Sábado': {},
          'Domingo': {}
        }
      };

      for (const horario of horarios) {
        const dia = this.getDiaNombre(horario.dia);
        const hora = this.formatearHora(horario.hora);

        const profesorNombre = horario.profesor_nombre
          ? `${horario.profesor_nombre} ${horario.profesor_apellido_paterno || ''} ${horario.profesor_apellido_materno || ''}`.trim()
          : 'Sin profesor';

        grupo.data[dia][hora] = {
          materia: horario.materia_nombre || 'Sin materia',
          profesor: profesorNombre,
          aula: horario.aula_nombre || 'N/A',
          edificio: horario.edificio_nombre || 'N/A',
          colorMateria: horario.materia_color || '#AAAAAA',
          colorGrupo: grupo.color
        };
      }

      return grupo;

    } catch (error) {
      throw new Error('Error al procesar el horario del grupo: ' + error.message);
    }
  }
  async getHorariosProfesoresPublicados() {
  try {
    const query = `
      SELECT 
        h.id,
        h.id_profesor_asignatura,
        h.id_grupo,
        h.id_aula,
        h.dia,
        h.hora::text as hora,
        h.publicado,

        -- GRUPO
        g.nombre as grupo_nombre,
        g.color_identificador as grupo_color,

        -- MATERIA
        a_mat.nombre as materia_nombre,
        a_mat.color_identificador as materia_color,

        -- PROFESOR
        p_profesor.id as profesor_id,
        u_profesor.nombre as profesor_nombre,
        u_profesor.apellido_paterno as profesor_apellido_paterno,
        u_profesor.apellido_materno as profesor_apellido_materno,

        -- AULA
        aula.nombre as aula_nombre,
        e.nombre as edificio_nombre

      FROM horario_clases h
      INNER JOIN grupo g ON h.id_grupo = g.id
      INNER JOIN profesor_asignatura pa ON h.id_profesor_asignatura = pa.id
      INNER JOIN asignatura a_mat ON pa.id_asignatura = a_mat.id
      INNER JOIN profesor p_profesor ON pa.id_profesor = p_profesor.id
      INNER JOIN usuario u_profesor ON p_profesor.id_usuario = u_profesor.id
      LEFT JOIN aula ON h.id_aula = aula.id
      LEFT JOIN edificio e ON aula.id_edificio = e.id
      WHERE h.publicado = true
      ORDER BY u_profesor.nombre, u_profesor.apellido_paterno, h.dia, h.hora
    `;

    const horarios = await this.repo.query(query);

    if (!horarios || horarios.length === 0) {
      return [];
    }

    const profesoresMap = new Map();

    for (const horario of horarios) {
      const profesorId = horario.profesor_id;

      if (!profesoresMap.has(profesorId)) {
        const profesorNombre = `${horario.profesor_nombre} ${horario.profesor_apellido_paterno || ''} ${horario.profesor_apellido_materno || ''}`.trim();

        profesoresMap.set(profesorId, {
          id: profesorId,
          nombre: profesorNombre,
          data: {
            'Lunes': {},
            'Martes': {},
            'Miércoles': {},
            'Jueves': {},
            'Viernes': {},
            'Sábado': {},
            'Domingo': {}
          }
        });
      }

      const profesor = profesoresMap.get(profesorId);

      const diaNombre = this.getDiaNombre(horario.dia);
      const hora = this.formatearHora(horario.hora);

      profesor.data[diaNombre][hora] = {
        materia: horario.materia_nombre || 'Sin materia',
        grupo: horario.grupo_nombre || 'Sin grupo',
        aula: horario.aula_nombre || 'N/A',
        edificio: horario.edificio_nombre || 'N/A',
        colorMateria: horario.materia_color || '#AAAAAA',
        colorGrupo: horario.grupo_color || '#CCCCCC'
      };
    }

    return Array.from(profesoresMap.values());

  } catch (error) {
    throw new Error('Error al obtener horarios de profesores publicados: ' + error.message);
  }
}

// También puedes agregar este método para obtener el horario de un profesor específico
async getHorarioProfesorPublicado(id_profesor: number) {
  try {
    const query = `
      SELECT 
        h.id,
        h.id_profesor_asignatura,
        h.id_grupo,
        h.id_aula,
        h.dia,
        h.hora::text as hora,
        h.publicado,

        g.nombre as grupo_nombre,
        g.color_identificador as grupo_color,

        a_mat.nombre as materia_nombre,
        a_mat.color_identificador as materia_color,

        p_profesor.id as profesor_id,
        u_profesor.nombre as profesor_nombre,
        u_profesor.apellido_paterno as profesor_apellido_paterno,
        u_profesor.apellido_materno as profesor_apellido_materno,

        aula.nombre as aula_nombre,
        e.nombre as edificio_nombre

      FROM horario_clases h
      INNER JOIN grupo g ON h.id_grupo = g.id
      INNER JOIN profesor_asignatura pa ON h.id_profesor_asignatura = pa.id
      INNER JOIN asignatura a_mat ON pa.id_asignatura = a_mat.id
      INNER JOIN profesor p_profesor ON pa.id_profesor = p_profesor.id
      INNER JOIN usuario u_profesor ON p_profesor.id_usuario = u_profesor.id
      LEFT JOIN aula ON h.id_aula = aula.id
      LEFT JOIN edificio e ON aula.id_edificio = e.id
      WHERE h.publicado = true AND p_profesor.id = $1
      ORDER BY h.dia, h.hora
    `;

    const horarios = await this.repo.query(query, [id_profesor]);

    if (!horarios || horarios.length === 0) {
      return null;
    }

    const profesorNombre = `${horarios[0].profesor_nombre} ${horarios[0].profesor_apellido_paterno || ''} ${horarios[0].profesor_apellido_materno || ''}`.trim();

    const profesor = {
      id: id_profesor,
      nombre: profesorNombre,
      data: {
        'Lunes': {},
        'Martes': {},
        'Miércoles': {},
        'Jueves': {},
        'Viernes': {},
        'Sábado': {},
        'Domingo': {}
      }
    };

    for (const horario of horarios) {
      const dia = this.getDiaNombre(horario.dia);
      const hora = this.formatearHora(horario.hora);

      // Inicializar como array si no existe
      if (!profesor.data[dia][hora]) {
        profesor.data[dia][hora] = [];
      }

      // Agregar la clase al array (para soportar clases múltiples en la misma hora)
      profesor.data[dia][hora].push({
        materia: horario.materia_nombre || 'Sin materia',
        grupo: horario.grupo_nombre || 'Sin grupo',
        aula: horario.aula_nombre || 'N/A',
        edificio: horario.edificio_nombre || 'N/A',
        colorMateria: horario.materia_color || '#AAAAAA',
        colorGrupo: horario.grupo_color || '#CCCCCC'
      });
    }

    return profesor;

  } catch (error) {
    throw new Error('Error al obtener horario del profesor publicado: ' + error.message);
  }
}
}