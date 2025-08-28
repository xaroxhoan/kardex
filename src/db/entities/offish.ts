import { IOffish } from '../../model/offish.model';
import {
  AfterInsert,
  AfterLoad,
  AfterUpdate,
  Column,
  Entity,
  In,
  Index,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Program } from './program';
import { SharedEntity } from './shared';
import { Unit } from './unit';
import { User } from './user';
import { Equipment } from './equipment';
import { OffishCrew } from './offish-crew';
import { localDate } from '../../config/datetime';
import { localTime } from '../../config/datetime';
import { AppDataSource as db } from '../../db/datasource';
import { OffishEquipment } from './offish-equipment';
import { TbHomeSignal } from 'react-icons/tb';
import { OffishDescription } from './offish-description';

@Entity({ name: 'offishs' })
@Index(['uniqueNumber', 'status', 'fromDate', 'toDate', 'deliveryDate'])
export class Offish extends SharedEntity implements IOffish {
  @Column({ nullable: true, type: 'varchar' })
  title?: string;

  @Column({ nullable: true, type: 'varchar' })
  uniqueNumber?: string;

  @OneToMany(() => OffishDescription, (od) => od.offish, {
    onDelete: 'NO ACTION',
  })
  descriptions?: OffishDescription[];

  @Column({ nullable: true, type: 'int' })
  status?: number;

  @Column({ nullable: true, type: 'varchar' })
  code?: string;

  @Column({ nullable: true, type: 'datetime' })
  fromDate?: Date;

  @Column({ nullable: true, type: 'datetime' })
  toDate?: Date;

  @Column({ nullable: true, type: 'datetime' })
  deliveryDate?: Date;

  @ManyToOne(() => User, { onDelete: 'NO ACTION' })
  producer?: User;

  @ManyToOne(() => User, { onDelete: 'NO ACTION' })
  manager?: User;

  @ManyToOne(() => User, { onDelete: 'NO ACTION' })
  delivery?: User;

  @ManyToOne(() => User, { onDelete: 'NO ACTION' })
  creator?: User;

  @ManyToOne(() => User, { onDelete: 'NO ACTION' })
  receiptor?: User;

  @Column({ nullable: true, type: 'datetime' })
  receiptionDate?: Date;

  @ManyToOne(() => User, { onDelete: 'NO ACTION' })
  revoker?: User;

  @Column({ nullable: true, type: 'datetime' })
  revokeDate?: Date;

  @ManyToOne(() => Program, { onDelete: 'NO ACTION' })
  program?: Program;

  @ManyToOne(() => Unit, { onDelete: 'NO ACTION' })
  unit?: Unit;

  @OneToMany(() => OffishCrew, (oc) => oc.offish, { onDelete: 'NO ACTION' })
  crew?: OffishCrew[];

  @OneToMany(() => OffishEquipment, (oc) => oc.offish, {
    onDelete: 'NO ACTION',
  })
  equipments?: OffishEquipment[];

  _fromDate?: string;

  _toDate?: string;

  _delivaryDate?: string;

  _date?: string;

  _hour?: string;

  _creation?: any;

  _delivery?: any;

  _recieption?: any;

  _revocation?: any;

  @AfterLoad()
  setFromDate() {
    try {
      if (this.creator) {
        this._creation = {
          creator: this.creator,
          date: `${localDate(this.createdAt)} (${localTime(this.createdAt)})`,
        };
      }
    } catch (err) {}

    try {
      if (this.delivery) {
        this._delivery = {
          delivery: this.delivery,
          date: `${localDate(this.deliveryDate)} (${localTime(
            this.deliveryDate
          )})`,
        };
      }
    } catch (err) {}

    try {
      if (this.receiptor) {
        this._recieption = {
          receiptor: this.receiptor,
          date: `${localDate(this.receiptionDate)} (${localTime(
            this.receiptionDate
          )})`,
        };
      }
    } catch (err) {}

    try {
      if (this.revoker) {
        this._revocation = {
          revoker: this.revoker,
          date: `${localDate(this.revokeDate)} (${localTime(this.revokeDate)})`,
        };
      }
    } catch (err) {}

    try {
      this._date = localDate(this.fromDate);
    } catch (err) {}

    try {
      this._fromDate = `${localDate(this.fromDate)} (${localTime(
        this.fromDate
      )})`;
    } catch (err) {
      this._fromDate = '';
    }

    try {
      this._delivaryDate = `${localDate(this.deliveryDate)} (${localTime(
        this.deliveryDate
      )})`;
    } catch (err) {
      this._delivaryDate = '';
    }

    try {
      this._toDate = `${localDate(this.toDate)} (${localTime(this.toDate)})`;
    } catch (err) {
      this._toDate = '';
    }
  }

  @AfterUpdate()
  async updateOffish() {
    const _equipments = db.getRepository(Equipment);
    const _offishes = db.getRepository(Offish);

    // const currentOffish = await _offishes.findOne({
    //   where: {
    //     id: this.id,
    //   },
    //   relations: {
    //     equipments: true,
    //   },
    // });

    const status = this.status;

    // const equipments = currentOffish?.equipments?.map((x) => x.id) || [];
    if (status === 2) {
      // set equipment to occupied
      // await _equipments.update(
      //   {
      //     id: In(equipments),
      //   },
      //   { occupied: true }
      // );
    }

    if (status === 3 || status === 4) {
      // release equipment from being occupied
      // await _equipments.update(
      //   {
      //     id: In(equipments),
      //   },
      //   { occupied: false }
      // );
    }
  }

  @AfterInsert()
  async insertOffish() {
    const _equipments = db.getRepository(Equipment);
    const _offishes = db.getRepository(Offish);

    // const currentOffish = await _offishes.findOne({
    //   where: {
    //     id: this.id,
    //   },
    //   relations: {
    //     equipments: true,
    //   },
    // });

    // const status = currentOffish?.status;
    // const equipments = currentOffish?.equipments?.map((x) => x.id) || [];

    // if (status === 2) {
    //   // set equipment to occupied
    //   await _equipments.update(
    //     {
    //       id: In(equipments),
    //     },
    //     { occupied: true }
    //   );
    // }

    // if (status === 3 || status === 4) {
    //   // release equipment from being occupied
    //   await _equipments.update(
    //     {
    //       id: In(equipments),
    //     },
    //     { occupied: false }
    //   );
    // }
  }
}
