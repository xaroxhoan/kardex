import { Category } from '../entities/category';
import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';

export default class CategorySeeder implements Seeder {
  async run(dataSource: DataSource): Promise<any> {
    const _categories = dataSource.getRepository(Category);

    const total = await _categories.count();

    if (total !== 0) return;

    const data = old.map(
      ({ NO, NAME_Device }) =>
        new Category({
          code: `${NO}`,
          name: NAME_Device,
        })
    );

    for (let cat of data) {
      await _categories.save(cat);
    }
  }
}

const old = [
  {
    NO: 1,
    NAME_Device: 'گرين 3',
  },
  {
    NO: 2,
    NAME_Device: 'دوربين',
  },
  {
    NO: 3,
    NAME_Device: 'نور  flood light ',
  },
  {
    NO: 4,
    NAME_Device: 'ناگرا  مرنز',
  },
  {
    NO: 5,
    NAME_Device: 'تلويزيون',
  },
  {
    NO: 6,
    NAME_Device: 'VTR',
  },
  {
    NO: 7,
    NAME_Device: 'سه پايه ميکروفن',
  },
  {
    NO: 8,
    NAME_Device: 'سه پايه دوربين',
  },
  {
    NO: 9,
    NAME_Device: 'مونيتور',
  },
  {
    NO: 10,
    NAME_Device: 'هدفون',
  },
  {
    NO: 11,
    NAME_Device: 'تغذيه دوربين',
  },
  {
    NO: 12,
    NAME_Device: 'شارژر باطري',
  },
  {
    NO: 13,
    NAME_Device: 'سه پايه نور',
  },
  {
    NO: 14,
    NAME_Device: 'پرژکتور',
  },
  {
    NO: 15,
    NAME_Device: 'رفلکتور',
  },
  {
    NO: 16,
    NAME_Device: 'گيره ميکروفن',
  },
  {
    NO: 17,
    NAME_Device: 'بادگير ميکروفن ',
  },
  {
    NO: 18,
    NAME_Device: 'باطري دوربين',
  },
  {
    NO: 19,
    NAME_Device: 'فيلتر',
  },
  {
    NO: 20,
    NAME_Device: 'بوم صدا',
  },
  {
    NO: 21,
    NAME_Device: 'شا رژر ناگرا',
  },
  {
    NO: 22,
    NAME_Device: 'ناگرا',
  },
  {
    NO: 23,
    NAME_Device: 'تلويزيون',
  },
  {
    NO: 24,
    NAME_Device: 'پوشش مويي',
  },
  {
    NO: 25,
    NAME_Device: 'دستگيره تفنگي',
  },
  {
    NO: 26,
    NAME_Device: 'بک دوربين ',
  },
  {
    NO: 27,
    NAME_Device: 'استابلايزر  دوربين',
  },
  {
    NO: 28,
    NAME_Device: 'قاب فيلتر',
  },
  {
    NO: 29,
    NAME_Device: 'ويزر دوربين',
  },
  {
    NO: 30,
    NAME_Device: 'کفي دوربين',
  },
  {
    NO: 31,
    NAME_Device: 'کابل صدا ',
  },
  {
    NO: 32,
    NAME_Device: 'سيار برق',
  },
  {
    NO: 33,
    NAME_Device: 'هفت عددبرد تيپ صدا',
  },
  {
    NO: 34,
    NAME_Device: 'پاوير ساپلاي',
  },
  {
    NO: 35,
    NAME_Device: 'کارمانت',
  },
  {
    NO: 36,
    NAME_Device: 'قرقره صدا',
  },
  {
    NO: 37,
    NAME_Device: 'سه پايه رفلکتور',
  },
  {
    NO: 38,
    NAME_Device: 'سايه بان',
  },
  {
    NO: 39,
    NAME_Device: 'vtr dsr',
  },
  {
    NO: 40,
    NAME_Device: '..............',
  },
  {
    NO: 41,
    NAME_Device: 'نا مشخص',
  },
  {
    NO: 42,
    NAME_Device: 'سايه بان',
  },
  {
    NO: 43,
    NAME_Device: 'دي ووي دي پلير',
  },
  {
    NO: 44,
    NAME_Device: 'دوربين عکاسي',
  },
  {
    NO: 45,
    NAME_Device: 'کابل تصوير',
  },
  {
    NO: 46,
    NAME_Device: 'کابل  برق',
  },
  {
    NO: 47,
    NAME_Device: 'قر قره صدا و تصوير',
  },
  {
    NO: 48,
    NAME_Device: 'ميکسر صدا',
  },
  {
    NO: 49,
    NAME_Device: 'بي سيم و شارژر',
  },
  {
    NO: 50,
    NAME_Device: 'ميکسر تصوير',
  },
  {
    NO: 51,
    NAME_Device: 'رسيور  و ديش',
  },
  {
    NO: 52,
    NAME_Device: 'مولتي متر',
  },
  {
    NO: 53,
    NAME_Device: 'راديو ضبط',
  },
  {
    NO: 54,
    NAME_Device: 'کيس کا مپيو تر',
  },
  {
    NO: 55,
    NAME_Device: 'کيف ابزار',
  },
  {
    NO: 56,
    NAME_Device: 'باراکودا',
  },
  {
    NO: 57,
    NAME_Device: 'شاريو',
  },
  {
    NO: 58,
    NAME_Device: 'صندلي',
  },
  {
    NO: 59,
    NAME_Device: 'دسته شاريو',
  },
  {
    NO: 60,
    NAME_Device: 'اتصالات صندلي',
  },
  {
    NO: 61,
    NAME_Device: 'پايه نصب دوربين',
  },
  {
    NO: 62,
    NAME_Device: 'اتصالات کفي جدا شونده',
  },
  {
    NO: 63,
    NAME_Device: 'چرخ بادي شاريو',
  },
  {
    NO: 64,
    NAME_Device: 'ريل پيچ',
  },
  {
    NO: 65,
    NAME_Device: 'ريل مستقيم',
  },
  {
    NO: 66,
    NAME_Device: 'وزنه تعادل',
  },
  {
    NO: 67,
    NAME_Device: 'بال آداپتور 100',
  },
  {
    NO: 68,
    NAME_Device: 'بال آداپتور افقي 100',
  },
  {
    NO: 69,
    NAME_Device: 'ميني کرين',
  },
  {
    NO: 70,
    NAME_Device: 'tripod adaptor mount150',
  },
  {
    NO: 71,
    NAME_Device: 'باطري شارژي قلمي',
  },
  {
    NO: 72,
    NAME_Device: 'گوشي بيسيم',
  },
  {
    NO: 73,
    NAME_Device: 'گل ميز',
  },
  {
    NO: 74,
    NAME_Device: 'هويه',
  },
  {
    NO: 75,
    NAME_Device: 'پله فلزي',
  },
  {
    NO: 76,
    NAME_Device: 'موانع پلاستيکي مخروطي',
  },
  {
    NO: 80,
    NAME_Device: 'ميکروفن hf',
  },
  {
    NO: 81,
    NAME_Device: 'هارد اکسترنال',
  },
  {
    NO: 82,
    NAME_Device: 'موس رايانه',
  },
  {
    NO: 83,
    NAME_Device: 'رابط ويديو',
  },
  {
    NO: 84,
    NAME_Device: 'رابط برق',
  },
  {
    NO: 85,
    NAME_Device: 'memory stick reader/writer',
  },
  {
    NO: 86,
    NAME_Device: 'memory stick',
  },
  {
    NO: 87,
    NAME_Device: 'کابل صدا قرقره',
  },
  {
    NO: 88,
    NAME_Device: 'کابل قرقره تصوير',
  },
  {
    NO: 89,
    NAME_Device: 'سيار برق',
  },
  {
    NO: 90,
    NAME_Device: 'سه پايه ميکروفن بلند',
  },
  {
    NO: 91,
    NAME_Device: 'مونيتور',
  },
  {
    NO: 92,
    NAME_Device: 'اتصالات نگهدارنده نور لاول',
  },
  {
    NO: 93,
    NAME_Device: 'دوربين عکاسي',
  },
  {
    NO: 94,
    NAME_Device: 'ويدئو تيپ',
  },
  {
    NO: 95,
    NAME_Device: 'تغذيه VTR',
  },
  {
    NO: 96,
    NAME_Device: 'ژوپيتر',
  },
  {
    NO: 97,
    NAME_Device: 'ريموت کنترل',
  },
  {
    NO: 98,
    NAME_Device: 'هويه ولر',
  },
  {
    NO: 99,
    NAME_Device: 'استابلايزر لنز دوربين',
  },
  {
    NO: 100,
    NAME_Device: 'گيرنده ميکروفن بي سيم',
  },
  {
    NO: 101,
    NAME_Device: 'فرستنده ميکروفن بي سيم',
  },
  {
    NO: 102,
    NAME_Device: 'کابل تصوير',
  },
  {
    NO: 103,
    NAME_Device: 'دوربين xd cam',
  },
  {
    NO: 104,
    NAME_Device: 'دوربين xd cam',
  },
  {
    NO: 105,
    NAME_Device: 'پروجيپ',
  },
  {
    NO: 106,
    NAME_Device: 'دوربينnex',
  },
  {
    NO: 107,
    NAME_Device: 'سه پايه دوربين ',
  },
  {
    NO: 108,
    NAME_Device: 'گوشي بيسيم',
  },
  {
    NO: 109,
    NAME_Device: 'فرستنده پرتابل صدا و تصوير',
  },
  {
    NO: 110,
    NAME_Device: 'مودم سيم کارت خور',
  },
  {
    NO: 111,
    NAME_Device: 'رابط باطري و فرستنده',
  },
  {
    NO: 112,
    NAME_Device: 'SSD',
  },
  {
    NO: 113,
    NAME_Device: 'ناگرا zoom',
  },
  {
    NO: 114,
    NAME_Device: 'ناگرا',
  },
  {
    NO: 115,
    NAME_Device: 'ميکروفن',
  },
  {
    NO: 116,
    NAME_Device: 'حفره پيک واسط',
  },
  {
    NO: 117,
    NAME_Device: 'کارت امبدر صدا A/D',
  },
  {
    NO: 118,
    NAME_Device: 'کارت ويديو PAL / SDI..  OUT',
  },
  {
    NO: 119,
    NAME_Device: 'تغذيه برق',
  },
  {
    NO: 120,
    NAME_Device: 'هارد ssd 2.5ُّ  SATA',
  },
  {
    NO: 121,
    NAME_Device: 'باند صدا M-AUDIO ',
  },
  {
    NO: 122,
    NAME_Device: 'گيره نور',
  },
  {
    NO: 124,
    NAME_Device: 'لنز canon',
  },
  {
    NO: 125,
    NAME_Device: 'رم ريدر ..sp',
  },
  {
    NO: 126,
    NAME_Device: 'دريل',
  },
  {
    NO: 127,
    NAME_Device: 'کابل USB  ميکروفن',
  },
  {
    NO: 128,
    NAME_Device: 'لنز  canon',
  },
  {
    NO: 129,
    NAME_Device: 'گيره سوسماري نور',
  },
  {
    NO: 130,
    NAME_Device: 'پاور کيس ',
  },
  {
    NO: 131,
    NAME_Device: 'کوادکوپتر',
  },
  {
    NO: 132,
    NAME_Device: 'ملخ به تعداد 4 عدد',
  },
  {
    NO: 133,
    NAME_Device: 'باطري کواد کوپتر',
  },
  {
    NO: 134,
    NAME_Device: 'شارژر USB',
  },
  {
    NO: 135,
    NAME_Device: 'اهرم  ريموت کنترل 2عدد',
  },
  {
    NO: 136,
    NAME_Device: 'لنز تله',
  },
  {
    NO: 137,
    NAME_Device: 'اسکن کانورتور',
  },
  {
    NO: 138,
    NAME_Device: 'مونيتورينگ صدا',
  },
  {
    NO: 139,
    NAME_Device: 'کانورتور',
  },
  {
    NO: 140,
    NAME_Device: 'دوربين تايم لپس',
  },
];
