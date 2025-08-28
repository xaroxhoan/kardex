import { Place } from '../entities/place';
import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';

export default class PlaceSeeder implements Seeder {
  async run(db: DataSource): Promise<any> {
    const _places = db.getRepository(Place);

    const total = await _places.count();

    if (total !== 0) return;

    const data = old.map(
      ({ NO, NAME_Place }) => new Place({ name: NAME_Place, code: `${NO}` })
    );

    for (let place of data) {
      await _places.save(place);
    }
  }
}
const old = [
  {
    NO: 1,
    NAME_Place: 'استوديو',
  },
  {
    NO: 2,
    NAME_Place: 'تجهيزات فني',
  },
  {
    NO: 3,
    NAME_Place: 'واحد سيار',
  },
  {
    NO: 4,
    NAME_Place: 'امپکس',
  },
  {
    NO: 5,
    NAME_Place: 'نودال',
  },
  {
    NO: 6,
    NAME_Place: 'تدوين غيرخطي',
  },
  {
    NO: 7,
    NAME_Place: 'واحد موسيقي',
  },
  {
    NO: 8,
    NAME_Place: 'واحد موسيقي',
  },
  {
    NO: 9,
    NAME_Place: 'واحد موسيقي',
  },
  {
    NO: 10,
    NAME_Place: 'مونيتورينگ',
  },
  {
    NO: 11,
    NAME_Place: 'تجهيزات',
  },
  {
    NO: 12,
    NAME_Place: 'باشگاه خبرنگاران',
  },
  {
    NO: 13,
    NAME_Place: 'بسيج',
  },
  {
    NO: 14,
    NAME_Place: 'تجهيزات فني',
  },
  {
    NO: 15,
    NAME_Place: 'تجهيزات فني',
  },
];
