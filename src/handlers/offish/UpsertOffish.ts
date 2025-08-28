import { Offish } from '../../db/entities/offish';
import { Program } from '../../db/entities/program';
import { Unit } from '../../db/entities/unit';
import { Equipment } from '../../db/entities/equipment';
import { User } from '../../db/entities/user';
import { Role } from '../../db/entities/role';
import { OffishCrew } from '../../db/entities/offish-crew';
import { AppDataSource as db } from '../../db/datasource';
import { Dict } from '../../contants';
import { In } from 'typeorm';
import moment from 'moment-timezone';
import jalali from 'jalali-moment';
import { Config } from '../../db/entities/config';
import { OffishEquipment } from '../../db/entities/offish-equipment';
import { OffishDescription } from '../../db/entities/offish-description';

const _offishes = db.getRepository(Offish);
const _programs = db.getRepository(Program);
const _equipments = db.getRepository(Equipment);
const _unit = db.getRepository(Unit);
const _user = db.getRepository(User);
const _role = db.getRepository(Role);
const _config = db.getRepository(Config);
const _offishDescription = db.getRepository(OffishDescription);

const handler = async (props: any) => {
  const {
    id,
    unit: unitId,
    producer: producerId,
    program: programId,
    fromDate,
    toDate,
    crew: crewList = [],
    equipments: eqList = [],
    deliverer,
    status,
    description,
  } = props || {};

  if (!producerId) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);
  const producer = await _user.findOneBy({ id: producerId });

  if (!unitId) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);
  const unit = await _unit.findOneBy({ id: unitId });

  if (!programId) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);
  const program = await _programs.findOneBy({ id: programId });

  let __equipments = await _equipments.find({
    where: { id: In(eqList?.map((x: any) => x.id) || []) },
  });

  __equipments = eqList.map((e: any) => {
    const item = __equipments.find((x) => e.id === x.id);

    if (!item) return;

    return item;
  });

  const delivery = await _user.findOneBy({ id: deliverer });

  const config = await _config.find({
    relations: {
      manager: true,
    },
  });
  const manager = await _user.findOneBy({ id: config[0]?.manager?.id });

  let crew: OffishCrew[] = [];
  let equipments: OffishEquipment[] = [];

  for (let cr of crewList) {
    const user = await _user.findOneBy({ id: cr.userId });
    const role = cr.roleId ? await _role.findOneBy({ id: cr?.roleId }) : null;
    crew.push(new OffishCrew({ user, role }));
  }

  await db.manager.transaction(async (_manager) => {
    if (id) {
      const offish = await _manager.findOneBy(Offish, { id });

      offish.update({
        unit,
        producer,
        program,
        fromDate: moment(fromDate).toDate(),
        toDate: moment(toDate).toDate(),
        status,
      });

      if (status === 2) {
        offish.delivery = delivery;
        offish.deliveryDate = new Date();
      }

      const oldCrew = await _manager.find(OffishCrew, {
        where: {
          offish: {
            id,
          },
        },
        relations: {
          offish: true,
        },
      });
      await _manager.softRemove(OffishCrew, oldCrew);

      const oldEquipments = await _manager.find(OffishEquipment, {
        where: {
          offish: {
            id,
          },
        },
        relations: {
          offish: true,
        },
      });
      await _manager.softRemove(OffishEquipment, oldEquipments);

      await _manager.save(offish);

      crew = crew?.map((x: OffishCrew) => {
        x.update({ ...x, offish });
        return x;
      });

      for (let item of crew) {
        await _manager.save(item);
      }

      __equipments.forEach((equipment) => {
        const count =
          eqList?.find((x: any) => x.id === equipment.id)?.count || 1;
        equipments.push(
          new OffishEquipment({
            equipment,
            offish,
            count,
          })
        );
      });

      for (let item of equipments) {
        await _manager.save(item);
      }

      if (description) {
        await _offishDescription.save(
          new OffishDescription({
            content: description,
            descriptor: delivery,
            offish,
          })
        );
      }
    } else {
      const date = moment(new Date().setHours(0, 0, 0)).toISOString();
      const dayCount = await _offishes
        .createQueryBuilder('o')
        .where('o.createdAt >= :date', { date })
        .getCount();

      const currentDate = jalali(new Date()).locale('fa').format('YYYYMMDD');

      const count = `${dayCount + 1}`.padStart(3, '0');

      const uniqueNumber = `${currentDate}${count}`;
      const offish = new Offish({
        unit,
        producer,
        program,
        fromDate: moment(fromDate).toDate(),
        toDate: moment(toDate).toDate(),
        delivery,
        status,
        uniqueNumber,
        manager,
        creator: delivery,
        descriptions: [],
      });

      if (status === 2) {
        offish.deliveryDate = new Date();
      }

      await _manager.save(offish);

      crew = crew?.map((x: OffishCrew) => {
        x.update({ ...x, offish });
        return x;
      });

      __equipments.forEach((equipment) => {
        const item = eqList?.find((x: any) => x.id === equipment.id);

        equipments.push(
          new OffishEquipment({
            equipment,
            offish,
            count: item?.count || 1,
          })
        );
      });

      for (let item of equipments) {
        await _manager.save(item);
      }

      for (let item of crew) {
        await _manager.save(item);
      }

      if (description) {
        await _offishDescription.save(
          new OffishDescription({
            content: description,
            descriptor: delivery,
            offish,
          })
        );
      }
    }
  });

  return Dict.SUCCESS_MESSAGE;
};

export const UpsertOffish: [string, any] = ['upsert-offish', handler];
