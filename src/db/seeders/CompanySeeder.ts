import { Company } from '../entities/company';
import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';

export default class CompanySeeder implements Seeder {
  async run(dataSource: DataSource): Promise<any> {
    const db = dataSource.getRepository(Company);

    const total = await db.count();

    if (total !== 0) return;

    const data = old.map(
      ({ No, NAME_CO }) => new Company({ code: `${No}`, name: NAME_CO })
    );

    for (let co of data) {
      await db.save(co);
    }
  }
}

const old = [
  {
    No: 1,
    NAME_CO: 'unyihz',
  },
  {
    No: 2,
    NAME_CO: 'SONY',
  },
  {
    No: 3,
    NAME_CO: 'panasonic',
  },
  {
    No: 4,
    NAME_CO: 'JVC',
  },
  {
    No: 5,
    NAME_CO: 'PHilips',
  },
  {
    No: 6,
    NAME_CO: 'sony',
  },
  {
    No: 7,
    NAME_CO: 'TAMSON',
  },
  {
    No: 8,
    NAME_CO: 'SENNHEISER',
  },
  {
    No: 9,
    NAME_CO: 'SHURE',
  },
  {
    No: 10,
    NAME_CO: 'NEUMANN',
  },
  {
    No: 11,
    NAME_CO: 'NATIONAL',
  },
  {
    No: 12,
    NAME_CO: 'ELECTRO VOICE',
  },
  {
    No: 13,
    NAME_CO: 'zoom',
  },
  {
    No: 14,
    NAME_CO: 'SENNHEISER',
  },
  {
    No: 15,
    NAME_CO: 'HOZAN',
  },
  {
    No: 16,
    NAME_CO: 'AUDIO TECHNICA',
  },
  {
    No: 17,
    NAME_CO: 'SACHTLER',
  },
  {
    No: 18,
    NAME_CO: 'CARTOONID',
  },
  {
    No: 19,
    NAME_CO: 'PIROUZ',
  },
  {
    No: 20,
    NAME_CO: 'TELEX',
  },
  {
    No: 21,
    NAME_CO: 'TDK',
  },
  {
    No: 22,
    NAME_CO: 'ENDORA',
  },
  {
    No: 23,
    NAME_CO: 'ID',
  },
  {
    No: 24,
    NAME_CO: 'LOWLE',
  },
  {
    No: 25,
    NAME_CO: 'IANEBEAM800',
  },
  {
    No: 26,
    NAME_CO: 'ARK',
  },
  {
    No: 27,
    NAME_CO: 'SOFT',
  },
  {
    No: 29,
    NAME_CO: 'IDX',
  },
  {
    No: 30,
    NAME_CO: 'NAGRA',
  },
  {
    No: 31,
    NAME_CO: 'NEC',
  },
  {
    No: 33,
    NAME_CO: 'CANON',
  },
  {
    No: 34,
    NAME_CO: 'FOGINON',
  },
  {
    No: 36,
    NAME_CO: 'GVG',
  },
  {
    No: 37,
    NAME_CO: 'CAVANDISH IRAN',
  },
  {
    No: 38,
    NAME_CO: 'نامشخص',
  },
  {
    No: 39,
    NAME_CO: '...........',
  },
  {
    No: 40,
    NAME_CO: 'sound craft',
  },
  {
    No: 41,
    NAME_CO: 'پيروز',
  },
  {
    No: 42,
    NAME_CO: 'beyer',
  },
  {
    No: 43,
    NAME_CO: 'SANAM',
  },
  {
    No: 44,
    NAME_CO: 'MOTOROLA',
  },
  {
    No: 45,
    NAME_CO: 'NEW',
  },
  {
    No: 46,
    NAME_CO: 'Nakamichi',
  },
  {
    No: 47,
    NAME_CO: 'پارس شهاب',
  },
  {
    No: 48,
    NAME_CO: 'weller',
  },
  {
    No: 49,
    NAME_CO: 'nakamichi',
  },
  {
    No: 50,
    NAME_CO: 'AEQ',
  },
  {
    No: 51,
    NAME_CO: 'TASCAM',
  },
  {
    No: 52,
    NAME_CO: 'MARANTZ',
  },
  {
    No: 53,
    NAME_CO: 'maxtor',
  },
  {
    No: 54,
    NAME_CO: 'فني',
  },
  {
    No: 55,
    NAME_CO: 'marshal',
  },
  {
    No: 56,
    NAME_CO: 'BTS',
  },
  {
    No: 57,
    NAME_CO: 'SAMAM',
  },
  {
    No: 58,
    NAME_CO: 'FUJINON',
  },
  {
    No: 59,
    NAME_CO: 'Camelion',
  },
  {
    No: 60,
    NAME_CO: 'نور جم',
  },
  {
    No: 61,
    NAME_CO: 'uniross',
  },
  {
    No: 62,
    NAME_CO: 'VIDEO LIGHT',
  },
  {
    No: 63,
    NAME_CO: 'data video',
  },
  {
    No: 64,
    NAME_CO: 'sony',
  },
  {
    No: 65,
    NAME_CO: 'FARSEEING',
  },
  {
    No: 66,
    NAME_CO: 'Manfrotto',
  },
  {
    No: 67,
    NAME_CO: 'ُSoliton',
  },
  {
    No: 68,
    NAME_CO: 'HUAWEI',
  },
  {
    No: 69,
    NAME_CO: 'Black Magic',
  },
  {
    No: 70,
    NAME_CO: 'zoom',
  },
  {
    No: 71,
    NAME_CO: 'TASCAM',
  },
  {
    No: 72,
    NAME_CO: 'AKG',
  },
  {
    No: 73,
    NAME_CO: 'blackmagicdesign',
  },
  {
    No: 74,
    NAME_CO: 'payke vaset eng',
  },
  {
    No: 75,
    NAME_CO: 'SOLITON',
  },
  {
    No: 76,
    NAME_CO: 'َََِADATA',
  },
  {
    No: 77,
    NAME_CO: 'Grass Valley',
  },
  {
    No: 78,
    NAME_CO: 'Silicon Power',
  },
  {
    No: 79,
    NAME_CO: 'METABO',
  },
  {
    No: 80,
    NAME_CO: 'TSCO',
  },
  {
    No: 81,
    NAME_CO: 'GoPro',
  },
  {
    No: 82,
    NAME_CO: 'َABLECOM',
  },
  {
    No: 83,
    NAME_CO: 'DJI',
  },
  {
    No: 84,
    NAME_CO: 'BOSCH',
  },
  {
    No: 85,
    NAME_CO: 'jvc',
  },
  {
    No: 86,
    NAME_CO: 'jvc',
  },
  {
    No: 87,
    NAME_CO: 'jvc',
  },
  {
    No: 88,
    NAME_CO: 'FUJINON',
  },
  {
    No: 89,
    NAME_CO: 'FUJINON',
  },
  {
    No: 90,
    NAME_CO: 'MAXLIGHT',
  },
  {
    No: 91,
    NAME_CO: 'COMICA',
  },
  {
    No: 92,
    NAME_CO: 'صميم',
  },
  {
    No: 93,
    NAME_CO: 'SONIFEX',
  },
  {
    No: 94,
    NAME_CO: 'Blackmagic',
  },
  {
    No: 95,
    NAME_CO: 'brinno',
  },
];
