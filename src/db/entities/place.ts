import { Column, Entity, Index, OneToMany } from 'typeorm';
import { SharedEntity } from './shared';
import { IPlace } from '../../model/place.model';
import { Equipment } from './equipment';

@Entity({ name: 'places' })
export class Place extends SharedEntity implements IPlace {
  @Index()
  @Column({ nullable: true, type: 'varchar' })
  name?: string;

  @Column({ nullable: true, type: 'varchar' })
  code?: string;

  @OneToMany(() => Equipment, (e) => e.place, { onDelete: 'NO ACTION' })
  equipments: Equipment[];
}
