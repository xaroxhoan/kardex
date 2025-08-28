import { Column, Entity, Index, OneToMany } from 'typeorm';
import { IUnits } from '../../model/unit.model';
import { SharedEntity } from './shared';
import { User } from './user';

@Entity({ name: 'units' })
export class Unit extends SharedEntity implements IUnits {
  constructor(porps: IUnits) {
    super(porps);
  }

  @Index()
  @Column({ nullable: true, type: 'varchar' })
  name: string;

  @Column({ nullable: true, type: 'varchar' })
  code: string;

  @OneToMany(() => User, (u) => u.unit, { onDelete: 'NO ACTION' })
  users?: User[];
}
