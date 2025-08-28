import { Column, Entity, ManyToOne } from 'typeorm';
import { SharedEntity } from './shared';
import { Offish } from './offish';
import { Equipment } from './equipment';

@Entity({ name: 'offish-equipments' })
export class OffishEquipment extends SharedEntity {
  @Column({ nullable: true, default: 1, type: 'int' })
  count?: number;

  @ManyToOne(() => Offish, (o) => o.equipments, { onDelete: 'NO ACTION' })
  offish: Offish;

  @ManyToOne(() => Equipment, (o) => o.offishs, { onDelete: 'NO ACTION' })
  equipment: Equipment;
}
