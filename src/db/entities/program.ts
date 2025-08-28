import { Column, Entity, Index } from 'typeorm';
import { SharedEntity } from './shared';
import { IProgram } from '../../model/program.model';

@Entity({ name: 'programs' })
export class Program extends SharedEntity implements IProgram {
  @Index()
  @Column({ nullable: true, type: 'varchar' })
  name?: string;

  @Column({ nullable: true, type: 'varchar' })
  code?: string;
}
