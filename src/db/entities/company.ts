import { Column, Entity, Index, OneToMany } from 'typeorm';
import { SharedEntity } from './shared';
import { ICompany } from '../../model/company.model';
import { Equipment } from './equipment';

@Entity({ name: 'companies' })
export class Company extends SharedEntity implements ICompany {
  @Index()
  @Column({ nullable: true, type: 'varchar' })
  name?: string;

  @Column({ nullable: true, type: 'varchar' })
  code?: string;

  @OneToMany(() => Equipment, (e) => e.company, { onDelete: 'NO ACTION' })
  equipments: Equipment[];
}
