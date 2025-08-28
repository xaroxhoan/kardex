import { Column, Entity, Index, OneToMany } from 'typeorm';
import { SharedEntity } from './shared';
import { ICategory } from '../../model/category.model';
import { Equipment } from './equipment';

@Entity({ name: 'categories' })
export class Category extends SharedEntity implements ICategory {
  @Index()
  @Column({ nullable: true, type: 'varchar' })
  name?: string;

  @Column({ nullable: true, type: 'varchar' })
  code?: string;

  @OneToMany(() => Equipment, (e) => e.category, { onDelete: 'NO ACTION' })
  equipments: Equipment[];
}
