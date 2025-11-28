// src/profesor/entities/profesor.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn, OneToMany } from 'typeorm';
import { Usuario } from '../../auth/entities/usuario.entity';
import { Grupo } from '../../grupo/entities/grupo.entity';
import { HorarioProfesor } from '../../horario_profesor/entities/horario_profesor.entity';

@Entity('profesor')
export class Profesor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'integer' })
  id_usuario: number;

  @Column({ type: 'varchar', length: 20, nullable: true })
  abreviatura_nombre: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  telefono: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  titulo: string;

  @Column({ type: 'varchar', length: 7, nullable: true })
  color_calendario: string;

  // ✅ CAMBIAR ESTO
  @OneToOne(() => Usuario, (usuario) => usuario.profesor)
  @JoinColumn({ name: 'id_usuario' })
  usuario: Usuario;

  @OneToMany(() => Grupo, (grupo) => grupo.tutor)
  gruposTutorados: Grupo[];

  @OneToMany(() => HorarioProfesor, (horarioProfesor) => horarioProfesor.profesor)
  horarios: HorarioProfesor[];
}
