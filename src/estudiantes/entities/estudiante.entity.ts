import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Usuario } from '../../auth/entities/usuario.entity';
import { Grupo } from '../../grupo/entities/grupo.entity';

@Entity('estudiante')
export class Estudiante {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'integer' })
  id_usuario: number;

  @Column({ type: 'integer' })
  id_grupo: number;

  @Column({ type: 'varchar', length: 50 })
  matricula: string;

  // 🔹 Relación con Usuario
  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'id_usuario' })
  usuario: Usuario;

  // 🔹 Relación con Grupo
  @ManyToOne(() => Grupo)
  @JoinColumn({ name: 'id_grupo' })
  grupo: Grupo;
}
