import * as adodb from 'node-adodb';
import { AppDataSource as db } from '../../db/datasource';
import { Offish } from '../../db/entities/offish';
import { OffishCrew } from '../../db/entities/offish-crew';
import { Equipment } from '../../db/entities/equipment';
import { User } from '../../db/entities/user';
import { Role } from '../../db/entities/role';
import { Program } from '../../db/entities/program';
import { IOffish } from '../../model/offish.model';
import moment from 'jalali-moment';
import { In } from 'typeorm';
import { OffishEquipment } from '../../db/entities/offish-equipment';

export async function offishSeeder(connection: adodb.open, window: any) {
  try {
    window.webContents.send('import-data', { key: 'offish', type: 'start' });

    const _offishs = db.getRepository(Offish);
    const _offishCrews = db.getRepository(OffishCrew);
    const _offishEquipments = db.getRepository(OffishEquipment);
    const _users = db.getRepository(User);
    const _equipments = db.getRepository(Equipment);
    const _roles = db.getRepository(Role);
    const _pgms = db.getRepository(Program);

    const all = await _offishs.find({ select: ['id'] });
    await _offishs.softRemove(all);
    const allCrew = await _offishCrews.find({ select: ['id'] });
    await _offishCrews.softRemove(all);

    const pgms = await _pgms.find();
    const users = await _users.find();
    const roles = await _roles.find();
    // const equipments = await _equipments.find();

    const old: any[] = await connection.query('SELECT * FROM tafish_id');

    for (let item of old) {
      // adding crew
      let crew: OffishCrew[] = [];
      let offishEqupments: OffishEquipment[] = [];
      const crewData = [1, 2, 3, 4]
        .map((x) => ({
          code: item[`position${x}`],
          empNumber: item[`NO_Avamel${x}`],
        }))
        .filter((x) => x.code !== 0)
        .map(({ code, empNumber }: any) => ({
          user: users.find((u) => u.empNumber === `${empNumber}`),
          role: roles.find((r) => r.code === `${code}`),
        }))
        .filter(({ user, role }: any) => user);

      for (let _crew of crewData) {
        const _item = new OffishCrew({});
        _item.user = _crew.user;
        _item.role = _crew.role;

        await _offishCrews.save(_item);
        crew = [...crew, _item];
      }

      //
      const _exitDate = item?.Date_Exit?.split('/')
        ?.map((x: string) => {
          if (x === '1300') return '1400';
          if (x === '1301') return '1401';
          if (x === '1302') return '1402';
          return x;
        })
        ?.join('/');
      const exitDate = moment.from(_exitDate, 'fa', 'YYYY/MM/DD').toDate();
      exitDate.setHours(
        Number(item?.Time_Exit?.split(':')[0]),
        Number(item?.Time_Exit?.split(':')[1])
      );

      const backDate = item.Date_Back?.split('/')
        ?.map((x: string) => {
          if (x === '1300') return '1400';
          if (x === '1301') return '1401';
          if (x === '1302') return '1402';
          return x;
        })
        ?.join('/');

      const deliveryDate = moment.from(backDate, 'fa', 'YYYY/MM/DD').toDate();
      deliveryDate?.setHours(
        Number(item?.Time_Back?.split(':')[0]),
        Number(item?.Time_Back?.split(':')[1])
      );

      const oldEq: any[] = await connection.query(
        `SELECT * FROM tafish_equipment Where NO_Afish = ${item.NO_Afish}`
      );

      const equipments = await _equipments.find({
        where: {
          fanni: In(oldEq.map((x) => `${x.NO_Technical}`)),
        },
      });

      //status: 0, 1, 2, 3
      const offish = new Offish({
        uniqueNumber: item.NO_Afish,
        program: pgms?.find((x) => x.code === `${item.Name_program}`),
        producer: users.find((x) => x.empNumber === `${item.Name_Ddirector}`),
        delivery: users.find((x) => x.empNumber === `${item.NO_Deliverer}`),
        fromDate: exitDate,
        toDate: deliveryDate,
        deliveryDate: exitDate,
        status: 3,
      } as IOffish);

      offish.crew = crew;

      // offish.equipments = equipments;

      for (let _equipment of equipments) {
        const _item = new OffishEquipment({});
        _item.offish = offish;
        _item.equipment = _equipment;
        _item.count = 1;

        await _offishEquipments.save(_item);
        offishEqupments = [...offishEqupments, _item];
      }

      offish.equipments = offishEqupments;

      await _offishs.save(offish);
    }

    window.webContents.send('import-data', { key: 'offish', type: 'end' });
  } catch (err) {
    window.webContents.send('import-data', { key: 'offish', type: 'error' });
  }
}
