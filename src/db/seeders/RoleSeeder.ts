import { Role } from '../entities/role';
import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';

export default class PlaceSeeder implements Seeder {
  async run(db: DataSource): Promise<any> {
    const _places = db.getRepository(Role);

    const total = await _places.count();

    if (total !== 0) return;

    const data = old.map(
      ({ NO, Name_position }) =>
        new Role({ name: Name_position, code: `${NO}` })
    );

    for (let place of data) {
      await _places.save(place);
    }
  }
}

const old = [
  {
    NO: 23,
    Name_position: 'تصويربردار',
  },
  {
    NO: 24,
    Name_position: 'صدابردار',
  },
  {
    NO: 25,
    Name_position: 'هماهنگي راديو',
  },
  {
    NO: 26,
    Name_position: 'فني',
  },
  {
    NO: 27,
    Name_position: 'واحد فني',
  },
  {
    NO: 28,
    Name_position: 'تهيه کننده',
  },
  {
    NO: 29,
    Name_position: 'مديرتولید سيما',
  },
  {
    NO: 30,
    Name_position: 'نور پرداز',
  },
  {
    NO: 31,
    Name_position: 'دستيار نور',
  },
  {
    NO: 32,
    Name_position: 'مدير خبر',
  },
  {
    NO: 33,
    Name_position: 'مدير راديو',
  },
  {
    NO: 34,
    Name_position: 'دستيار صدا',
  },
  {
    NO: 35,
    Name_position: 'مدير توليد راديو',
  },
  {
    NO: 36,
    Name_position: 'تهيه کننده راديو',
  },
  {
    NO: 38,
    Name_position: 'واحد STM1',
  },
  {
    NO: 40,
    Name_position: 'مدير توليد سيما',
  },
  {
    NO: 43,
    Name_position: 'معاون سيما',
  },
  {
    NO: 44,
    Name_position: 'مدير فضاي مجازي',
  },
  {
    NO: 45,
    Name_position: 'پخش سيما',
  },
  {
    NO: 47,
    Name_position: 'مدير خبر',
  },
  {
    NO: 48,
    Name_position: 'صدابردار',
  },
];
