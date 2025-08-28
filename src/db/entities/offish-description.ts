import { AfterLoad, Column, Entity, ManyToOne } from 'typeorm';
import { IOffishDesicription } from '../../model/offish-description.model';
import { Offish } from './offish';
import { User } from './user';
import { SharedEntity } from './shared';
import { localDate } from '../../config/datetime';
import { localTime } from '../../config/datetime';

@Entity({
  name: 'offish-descriptions',
})
export class OffishDescription
  extends SharedEntity
  implements IOffishDesicription
{
  @Column({ nullable: true, type: 'text' })
  content: string;

  @ManyToOne(() => Offish, (o) => o.crew, { onDelete: 'NO ACTION' })
  offish: Offish;

  @ManyToOne(() => User, (u) => u.OffishDescription, { onDelete: 'NO ACTION' })
  descriptor: User;

  date: any;

  @AfterLoad()
  setDate() {
    this.date = `${localDate(this.createdAt)} (${localTime(this.createdAt)})`;
  }
}
