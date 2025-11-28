import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Profesor } from 'src/profesor/entities/profesor.entity';
import { Aula } from 'src/aula/entities/aula.entity';

@Entity('profesor_aula')
export class ProfesorAula {
  @PrimaryGeneratedColumn()
  id: number;  

  @Column()
  id_profesor: number;

  @Column()
  id_aula: number;

  @Column()
  id_periodo: number;

  @ManyToOne(() => Profesor)
  @JoinColumn({ name: 'id_profesor' })
  profesor: Profesor;

  @ManyToOne(() => Aula)
  @JoinColumn({ name: 'id_aula' })
  aula: Aula;
}