import { Column, Entity, Index, ManyToMany, ManyToOne } from 'typeorm';
import { SharedEntity } from './shared';
import { IEquipment } from '../../model/equipment.model';
import { Place } from './place';
import { Category } from './category';
import { Company } from './company';
import { Offish } from './offish';
import { OffishEquipment } from './offish-equipment';

@Entity({ name: 'equipments' })
@Index(['model', 'fanni', 'serial', 'status'])
export class Equipment extends SharedEntity implements IEquipment {
  @Column({ nullable: true, type: 'varchar' })
  code?: string;

  @Column({ nullable: true, type: 'varchar' })
  model?: string;

  @Column({ nullable: true, type: 'varchar' })
  amval?: string;

  @Column({ nullable: true, type: 'int' })
  status?: number;

  @Column({ nullable: true, type: 'varchar' })
  fanni?: string;

  @Column({ nullable: true, type: 'varchar' })
  serial?: string;

  @Column({ nullable: true, type: 'text' })
  description?: string;

  @Column({ nullable: true, default: false, type: 'boolean' })
  occupied: boolean;

  @Column({ nullable: true, default: true, type: 'boolean' })
  unique: boolean;

  @ManyToOne(() => Company, (c) => c.equipments, { onDelete: 'NO ACTION' })
  company?: Company;

  @ManyToOne(() => Category, (c) => c.equipments, { onDelete: 'NO ACTION' })
  category?: Category;

  @ManyToOne(() => Place, (c) => c.equipments, { onDelete: 'NO ACTION' })
  place?: Place;

  @ManyToMany(() => OffishEquipment, (o) => o.equipment, {
    onDelete: 'NO ACTION',
  })
  offishs: OffishEquipment[];
}
