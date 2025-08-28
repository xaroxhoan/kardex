import { Unit } from '../entities/unit';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';

export default class UnitSeeder implements Seeder {
  async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager
  ): Promise<any> {
    const unints = dataSource.getRepository(Unit);

    const count = await unints.count();

    if (count === 0) {
      const unitList = data.map(({ code, name }) => new Unit({ code, name }));

      for (let unit of unitList) {
        await unints.save(unit);
      }
    }
  }
}

const data = [
  {
    code: '1',
    name: 'پشتیبانی فنی',
  },
  {
    code: '2',
    name: 'تولید سیما',
  },
  {
    code: '3',
    name: 'پخش سیما',
  },
  {
    code: '4',
    name: 'تولید صدا',
  },
  {
    code: '5',
    name: 'پخش صدا',
  },
  {
    code: '6',
    name: 'خبر',
  },
  {
    code: '7',
    name: 'فضای مجازی',
  },
  {
    code: '8',
    name: 'فناوری اطلاعات',
  },
  {
    code: '9',
    name: 'ارتباطات',
  },
  {
    code: '10',
    name: 'آرشیو',
  },
  {
    code: '11',
    name: 'حراست',
  },
  {
    code: '12',
    name: 'اداری',
  },
  {
    code: '13',
    name: 'موسیقی',
  },
  {
    code: '14',
    name: 'برنامه ریزی',
  },
  {
    code: '15',
    name: 'تاسیسات',
  },
  {
    code: '16',
    name: 'دکور',
  },
  {
    code: '17',
    name: 'خدمات',
  },
  {
    code: '18',
    name: 'ترابری',
  },
];
