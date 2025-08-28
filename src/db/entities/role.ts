import { Column, Entity, Index, OneToMany } from 'typeorm';
import { SharedEntity } from './shared';
import { IRole } from '../../model/role.model';
import { OffishCrew } from './offish-crew';
import { User } from './user';

@Entity({ name: 'roles' })
export class Role extends SharedEntity implements IRole {
  @Index()
  @Column({ nullable: true, type: 'varchar' })
  name?: string;

  @Column({ nullable: true, type: 'varchar' })
  code?: string;

  @OneToMany(() => OffishCrew, (oc) => oc.role, { onDelete: 'NO ACTION' })
  offishCrew: OffishCrew[];

  @OneToMany(() => User, (u) => u.role, { onDelete: 'NO ACTION' })
  users: User[];
}
