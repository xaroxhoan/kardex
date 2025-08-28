import 'reflect-metadata';
import { IUser } from '../../model/user.model';
import { Column, Entity, Index, ManyToOne, OneToMany } from 'typeorm';
import { SharedEntity } from './shared';
import { Unit } from './unit';
import { OffishCrew } from './offish-crew';
import { Role } from './role';
import { OffishDescription } from './offish-description';

const password = Buffer.from('123456').toString('hex');
@Entity({
  name: 'users',
})
@Index(['fullName', 'empNumber'])
export class User extends SharedEntity implements IUser {
  constructor(props: IUser) {
    super(props);
  }

  @Column({ nullable: true, type: 'varchar' })
  fullName: string;

  @Column({ nullable: true, type: 'varchar', default: password })
  password?: string;

  @Column({ nullable: true, type: 'boolean' })
  isFanni: boolean;

  @Column({ nullable: true, type: 'boolean', default: false })
  isAdmin: boolean;

  @Column({ nullable: true, type: 'varchar' })
  empNumber?: string;

  @Column({ nullable: true, type: 'int' })
  empType?: number;

  @ManyToOne(() => Unit, (u) => u.users, { onDelete: 'NO ACTION' })
  unit?: Unit;

  @OneToMany(() => OffishCrew, (oc) => oc.role, { onDelete: 'NO ACTION' })
  offishCrew?: OffishCrew[];

  @ManyToOne(() => Role, (r) => r.users, { onDelete: 'NO ACTION' })
  role?: Role;

  @OneToMany(() => OffishDescription, (od) => od.descriptor, {
    onDelete: 'NO ACTION',
  })
  OffishDescription: OffishDescription[];
}
