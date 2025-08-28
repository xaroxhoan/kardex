import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import { IConfig } from '../../model/config.model';
import { SharedEntity } from './shared';
import { User } from './user';

@Entity({ name: 'configs' })
export class Config extends SharedEntity implements IConfig {
  @OneToOne(() => User)
  @JoinColumn()
  manager?: User;

  @Column({ nullable: true, type: 'varchar' })
  theme?: 'dark' | 'light';

  @Column({ nullable: true, type: 'int' })
  width?: number;

  @Column({ nullable: true, type: 'int' })
  height?: number;
}
