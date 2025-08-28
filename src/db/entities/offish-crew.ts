import { Column, Entity, ManyToMany, ManyToOne, OneToMany } from 'typeorm';
import { SharedEntity } from './shared';
import { User } from './user';
import { Role } from './role';
import { Offish } from './offish';

@Entity({ name: 'offish-crew' })
export class OffishCrew extends SharedEntity {
  @ManyToOne(() => User, (u) => u.offishCrew, { onDelete: 'NO ACTION' })
  user?: User;

  @ManyToOne(() => Role, (r) => r.offishCrew, { onDelete: 'NO ACTION' })
  role?: Role;

  @ManyToOne(() => Offish, (o) => o.crew, { onDelete: 'NO ACTION' })
  offish: Offish;
}
