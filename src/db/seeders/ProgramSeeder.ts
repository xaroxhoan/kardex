import { Program } from '../entities/program';
import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';

export default class ProgramSeeder implements Seeder {
  async run(db: DataSource): Promise<any> {
    const _pgms = db.getRepository(Program);

    const total = await _pgms.count();

    if (total !== 0) return;

    const data = old.map(
      ({ NO, Name_program }) =>
        new Program({ name: Name_program, code: `${NO}` })
    );

    for (let pgm of data) {
      await _pgms.save(pgm);
    }
  }
}
const old = [
  {
    NO: 125,
    Name_program: 'زمزمه شهر',
  },
  {
    NO: 261,
    Name_program: 'کنکاش',
  },
  {
    NO: 60,
    Name_program: 'تلاش',
  },
  {
    NO: 78,
    Name_program: 'جشنواره تئاتر',
  },
  {
    NO: 130,
    Name_program: 'سايبون عاشقي',
  },
  {
    NO: 16,
    Name_program: 'اعتياد',
  },
  {
    NO: 7,
    Name_program: 'ارتباط ',
  },
  {
    NO: 77,
    Name_program: 'جشنواره',
  },
  {
    NO: 178,
    Name_program: 'فني',
  },
  {
    NO: 54,
    Name_program: 'تاکسي',
  },
  {
    NO: 231,
    Name_program: 'نوجوان',
  },
  {
    NO: 128,
    Name_program: 'زندانيان',
  },
  {
    NO: 57,
    Name_program: 'تست مجري',
  },
  {
    NO: 187,
    Name_program: 'گزارش ويژه',
  },
  {
    NO: 165,
    Name_program: 'ضبط استوديويي',
  },
  {
    NO: 101,
    Name_program: 'ديار آشنا',
  },
  {
    NO: 196,
    Name_program: 'محفل انس',
  },
  {
    NO: 108,
    Name_program: 'رحلت امام',
  },
  {
    NO: 5,
    Name_program: 'پلاک هشت',
  },
  {
    NO: 168,
    Name_program: 'عشق کبود',
  },
  {
    NO: 208,
    Name_program: 'مستند رودخانه کارون',
  },
  {
    NO: 65,
    Name_program: 'توليد سيما',
  },
  {
    NO: 186,
    Name_program: 'گزارش روز',
  },
  {
    NO: 18,
    Name_program: 'افتتاح شبکه',
  },
  {
    NO: 30,
    Name_program: 'باشگاه جوان',
  },
  {
    NO: 179,
    Name_program: '',
  },
  {
    NO: 117,
    Name_program: 'روز خبرنگار',
  },
  {
    NO: 157,
    Name_program: 'شهداي بهبهان',
  },
  {
    NO: 87,
    Name_program: 'حماسه خرمشهر',
  },
  {
    NO: 88,
    Name_program: 'حماسه ماندگار',
  },
  {
    NO: 258,
    Name_program: 'کنگره  آيت الله جمي',
  },
  {
    NO: 244,
    Name_program: 'همراه ليگ برتر ',
  },
  {
    NO: 46,
    Name_program: 'بيت المقدس',
  },
  {
    NO: 120,
    Name_program: 'روستا',
  },
  {
    NO: 236,
    Name_program: 'دهه فجر',
  },
  {
    NO: 134,
    Name_program: 'سخنراني',
  },
  {
    NO: 80,
    Name_program: 'جهش',
  },
  {
    NO: 209,
    Name_program: 'معرفي  مرکز',
  },
  {
    NO: 193,
    Name_program: 'مجله اقتصادي',
  },
  {
    NO: 115,
    Name_program: 'روابط عمومي',
  },
  {
    NO: 189,
    Name_program: 'ماه مهربون',
  },
  {
    NO: 201,
    Name_program: 'مسابقه تلاش',
  },
  {
    NO: 24,
    Name_program: 'انتخابات',
  },
  {
    NO: 98,
    Name_program: 'دهه فجر',
  },
  {
    NO: 50,
    Name_program: 'پژواک',
  },
  {
    NO: 212,
    Name_program: 'منطقه آزاد',
  },
  {
    NO: 19,
    Name_program: 'افق رسانه',
  },
  {
    NO: 248,
    Name_program: 'واحد موسيقي',
  },
  {
    NO: 56,
    Name_program: 'ترابري',
  },
  {
    NO: 246,
    Name_program: 'واحد انيميشن',
  },
  {
    NO: 42,
    Name_program: 'به سوي روشنايي',
  },
  {
    NO: 232,
    Name_program: 'نوروز اروند',
  },
  {
    NO: 44,
    Name_program: 'بهارانه',
  },
  {
    NO: 141,
    Name_program: 'سي بهار',
  },
  {
    NO: 34,
    Name_program: 'بزرگداشت فخري',
  },
  {
    NO: 220,
    Name_program: 'بسکتبال',
  },
  {
    NO: 59,
    Name_program: 'تعميرات و نگهداري',
  },
  {
    NO: 180,
    Name_program: 'فيلم سينمايي',
  },
  {
    NO: 140,
    Name_program: 'سوم خرداد',
  },
  {
    NO: 230,
    Name_program: 'نوآوري و شکوفايي',
  },
  {
    NO: 159,
    Name_program: 'شهداي روحانيت',
  },
  {
    NO: 76,
    Name_program: 'جشن پدر دختري',
  },
  {
    NO: 143,
    Name_program: 'سينما رکس',
  },
  {
    NO: 4,
    Name_program: 'آقاي انضباط',
  },
  {
    NO: 64,
    Name_program: 'توسعه و شکوفايي',
  },
  {
    NO: 97,
    Name_program: 'دفاع مقدس',
  },
  {
    NO: 169,
    Name_program: 'عيدانه',
  },
  {
    NO: 53,
    Name_program: 'لحظه حيات',
  },
  {
    NO: 100,
    Name_program: 'دوربين حرف مي زنه',
  },
  {
    NO: 241,
    Name_program: 'همايش رضوي',
  },
  {
    NO: 110,
    Name_program: 'رسم عاشقي',
  },
  {
    NO: 170,
    Name_program: 'عينک آفتابي',
  },
  {
    NO: 255,
    Name_program: 'کار',
  },
  {
    NO: 205,
    Name_program: 'مستند',
  },
  {
    NO: 195,
    Name_program: 'محرم',
  },
  {
    NO: 20,
    Name_program: 'اقتصاد',
  },
  {
    NO: 84,
    Name_program: 'چشمه حيات',
  },
  {
    NO: 163,
    Name_program: 'صبح جنوبي',
  },
  {
    NO: 156,
    Name_program: 'شهداي انقلاب',
  },
  {
    NO: 262,
    Name_program: 'کودک',
  },
  {
    NO: 227,
    Name_program: 'نمايشگاه',
  },
  {
    NO: 9,
    Name_program: 'آيينه اروند',
  },
  {
    NO: 61,
    Name_program: 'تله تئاتر',
  },
  {
    NO: 177,
    Name_program: 'فقط زرد طلايي',
  },
  {
    NO: 28,
    Name_program: 'ايستگاه سيزده',
  },
  {
    NO: 63,
    Name_program: 'توديع',
  },
  {
    NO: 89,
    Name_program: 'حوزه علميه',
  },
  {
    NO: 217,
    Name_program: 'نخبگان',
  },
  {
    NO: 207,
    Name_program: 'مستند دا',
  },
  {
    NO: 58,
    Name_program: 'تصميم دهم',
  },
  {
    NO: 360,
    Name_program: 'محرم دلها',
  },
  {
    NO: 289,
    Name_program: 'تيزر راهپيمايي',
  },
  {
    NO: 282,
    Name_program: 'بيت اهلنا',
  },
  {
    NO: 281,
    Name_program: 'ارتباط سيل',
  },
  {
    NO: 318,
    Name_program: 'نیم روز سرخ',
  },
  {
    NO: 283,
    Name_program: 'ترتيل',
  },
  {
    NO: 284,
    Name_program: 'ترتيل خرمشهر',
  },
  {
    NO: 326,
    Name_program: 'دل آواز',
  },
  {
    NO: 292,
    Name_program: 'صبح و زندگي',
  },
  {
    NO: 298,
    Name_program: 'مثلث',
  },
  {
    NO: 358,
    Name_program: 'لیگ فوتبال برتر',
  },
  {
    NO: 295,
    Name_program: 'فرصتي ديگر',
  },
  {
    NO: 296,
    Name_program: 'في بيتي',
  },
  {
    NO: 300,
    Name_program: 'آينه ها',
  },
  {
    NO: 294,
    Name_program: 'صوت القريه',
  },
  {
    NO: 290,
    Name_program: 'رو در رو',
  },
  {
    NO: 301,
    Name_program: 'کافه اروند قول و غزل',
  },
  {
    NO: 304,
    Name_program: 'همسايگان نخلها',
  },
  {
    NO: 303,
    Name_program: 'آدينه',
  },
  {
    NO: 305,
    Name_program: 'نسخه',
  },
  {
    NO: 302,
    Name_program: 'شبهاي فيروزه اي',
  },
  {
    NO: 307,
    Name_program: 'سفر وزير',
  },
  {
    NO: 306,
    Name_program: 'تحويل سال',
  },
  {
    NO: 313,
    Name_program: 'آينه هنر ',
  },
  {
    NO: 310,
    Name_program: 'شما بپرسيد',
  },
  {
    NO: 309,
    Name_program: 'مهد فوتبال',
  },
  {
    NO: 308,
    Name_program: 'آینه هنر',
  },
  {
    NO: 311,
    Name_program: 'چهل بهار',
  },
  {
    NO: 312,
    Name_program: 'جوان',
  },
  {
    NO: 263,
    Name_program: 'حجاب',
  },
  {
    NO: 314,
    Name_program: 'مدرسه عشق',
  },
  {
    NO: 316,
    Name_program: 'از نهر تا بحر',
  },
  {
    NO: 319,
    Name_program: 'سبز سفید سرخ',
  },
  {
    NO: 327,
    Name_program: 'روشنا',
  },
  {
    NO: 359,
    Name_program: ',واحد سیار',
  },
  {
    NO: 315,
    Name_program: 'آيين معرفت',
  },
  {
    NO: 317,
    Name_program: 'فصل آزمودگي',
  },
  {
    NO: 320,
    Name_program: 'بازتاب',
  },
  {
    NO: 321,
    Name_program: 'روزگار اروند',
  },
  {
    NO: 325,
    Name_program: 'قطره ؛ موج ؛ دريا',
  },
  {
    NO: 324,
    Name_program: 'طلوع فجر',
  },
  {
    NO: 322,
    Name_program: 'خرمشهر ',
  },
  {
    NO: 323,
    Name_program: 'ايران شاد',
  },
  {
    NO: 330,
    Name_program: 'از دور سلام',
  },
  {
    NO: 329,
    Name_program: 'بازگشايي مدارس',
  },
  {
    NO: 328,
    Name_program: 'روزگار اروند',
  },
  {
    NO: 350,
    Name_program: 'دیوان شعر',
  },
  {
    NO: 332,
    Name_program: 'از دور سلام',
  },
  {
    NO: 331,
    Name_program: 'دل آواز',
  },
  {
    NO: 351,
    Name_program: 'ققنوس',
  },
  {
    NO: 353,
    Name_program: 'قلعه',
  },
  {
    NO: 356,
    Name_program: 'یادمان شهدای ذوالفقاری',
  },
  {
    NO: 357,
    Name_program: 'شب چله',
  },
  {
    NO: 99,
    Name_program: 'مراسم سردار سليماني',
  },
  {
    NO: 204,
    Name_program: 'اس اس آسيا',
  },
  {
    NO: 400,
    Name_program: 'پوشش فوتبال',
  },
  {
    NO: 401,
    Name_program: 'بهار اروند',
  },
  {
    NO: 402,
    Name_program: 'نوروز اروند',
  },
  {
    NO: 403,
    Name_program: 'ساعه خير',
  },
  {
    NO: 404,
    Name_program: 'بهار قرآن',
  },
  {
    NO: 405,
    Name_program: 'شب قدر',
  },
  {
    NO: 406,
    Name_program: 'مسابقات زورخانه اي',
  },
  {
    NO: 407,
    Name_program: 'خبر',
  },
  {
    NO: 408,
    Name_program: 'محرم عربي',
  },
  {
    NO: null,
    Name_program: 'شب هاي اروند',
  },
  {
    NO: null,
    Name_program: 'آينه ها',
  },
  {
    NO: null,
    Name_program: 'ياريگر',
  },
  {
    NO: null,
    Name_program: 'شب هاي اروند',
  },
  {
    NO: null,
    Name_program: 'جشن پدر دختري',
  },
  {
    NO: null,
    Name_program: 'رصد',
  },
  {
    NO: null,
    Name_program: 'پلاک هشت',
  },
  {
    NO: null,
    Name_program: 'پلاک هشت',
  },
  {
    NO: 112,
    Name_program: 'رنج  و گنج',
  },
  {
    NO: 144,
    Name_program: 'سينه زني محرم',
  },
  {
    NO: 228,
    Name_program: 'نهم دي',
  },
  {
    NO: 51,
    Name_program: 'پلاک هشت',
  },
  {
    NO: 160,
    Name_program: 'شهداي شيميايي',
  },
  {
    NO: 173,
    Name_program: 'فوتبال',
  },
  {
    NO: 113,
    Name_program: 'رهايي',
  },
  {
    NO: 182,
    Name_program: 'گام بلند سربلندي',
  },
  {
    NO: 151,
    Name_program: 'شبکه يک',
  },
  {
    NO: 219,
    Name_program: 'نفت و گاز',
  },
  {
    NO: 2,
    Name_program: 'آشپزي',
  },
  {
    NO: 116,
    Name_program: 'روايت کاروان',
  },
  {
    NO: 251,
    Name_program: 'ويژه صدا و سيما',
  },
  {
    NO: 127,
    Name_program: 'زنان سوم خرداد',
  },
  {
    NO: 33,
    Name_program: 'بچه هاي مسجد',
  },
  {
    NO: 257,
    Name_program: 'جوان جنوبي',
  },
  {
    NO: 146,
    Name_program: 'شب شعر ملي',
  },
  {
    NO: 10,
    Name_program: 'اجراي مشترک',
  },
  {
    NO: 259,
    Name_program: 'کنگره سرداران شهيد',
  },
  {
    NO: 222,
    Name_program: 'نماز جمعه',
  },
  {
    NO: 119,
    Name_program: 'روزگار جواني',
  },
  {
    NO: 124,
    Name_program: 'زمزمه سحري',
  },
  {
    NO: 234,
    Name_program: 'نيمه سوم',
  },
  {
    NO: 6,
    Name_program: 'آن ور شهر ما',
  },
  {
    NO: 31,
    Name_program: 'بانوي شهر',
  },
  {
    NO: 254,
    Name_program: 'يک نيمه با شما',
  },
  {
    NO: 237,
    Name_program: 'هفته دفاع مقدس',
  },
  {
    NO: 48,
    Name_program: 'پشتيبان توليد',
  },
  {
    NO: 148,
    Name_program: 'شبهاي اروند',
  },
  {
    NO: 215,
    Name_program: 'موج جنوبي',
  },
  {
    NO: 93,
    Name_program: 'خط توليد',
  },
  {
    NO: 226,
    Name_program: 'نماز وحدت',
  },
  {
    NO: 69,
    Name_program: 'تيک',
  },
  {
    NO: 249,
    Name_program: 'وب سايت',
  },
  {
    NO: 139,
    Name_program: 'سفر رياست جمهوري',
  },
  {
    NO: 49,
    Name_program: 'پاناسه',
  },
  {
    NO: 162,
    Name_program: 'صبح آغاز',
  },
  {
    NO: 183,
    Name_program: 'گپ و گفت',
  },
  {
    NO: 171,
    Name_program: 'غذاهاي محلي',
  },
  {
    NO: 103,
    Name_program: 'ديوان شعر',
  },
  {
    NO: 25,
    Name_program: 'انعکاس',
  },
  {
    NO: 1,
    Name_program: 'آخرين منجي',
  },
  {
    NO: 35,
    Name_program: 'برداشت گندم',
  },
  {
    NO: 218,
    Name_program: 'نسيم بهمنشير',
  },
  {
    NO: 29,
    Name_program: 'با نمايندگان',
  },
  {
    NO: 41,
    Name_program: 'بنکله',
  },
  {
    NO: 265,
    Name_program: 'ديدار',
  },
  {
    NO: 276,
    Name_program: 'نمايش فجر',
  },
  {
    NO: 275,
    Name_program: 'خانواده',
  },
  {
    NO: 355,
    Name_program: 'گام سربلندی',
  },
  {
    NO: 263,
    Name_program: 'حراست',
  },
  {
    NO: 271,
    Name_program: 'عزاداري',
  },
  {
    NO: 268,
    Name_program: 'سلام ايراني',
  },
  {
    NO: 270,
    Name_program: 'شيخ قنوتي',
  },
  {
    NO: 266,
    Name_program: 'رصد ',
  },
  {
    NO: 269,
    Name_program: 'سيماي شهر',
  },
  {
    NO: 279,
    Name_program: 'کاروان مراسم اربعيين',
  },
  {
    NO: 274,
    Name_program: 'مهدويت',
  },
  {
    NO: 264,
    Name_program: 'در شهر',
  },
  {
    NO: 277,
    Name_program: 'نوا و نما',
  },
  {
    NO: 273,
    Name_program: 'مشاغل',
  },
  {
    NO: 278,
    Name_program: 'ورزش',
  },
  {
    NO: 267,
    Name_program: 'روحانيت',
  },
  {
    NO: 272,
    Name_program: 'فيدوس',
  },
  {
    NO: 72,
    Name_program: 'جام جم',
  },
  {
    NO: 23,
    Name_program: 'انتخاب ايراني',
  },
  {
    NO: 194,
    Name_program: 'مجله علمي',
  },
  {
    NO: 188,
    Name_program: 'گفتمان توسعه',
  },
  {
    NO: 43,
    Name_program: 'به سوي نور',
  },
  {
    NO: 155,
    Name_program: 'شهدا',
  },
  {
    NO: 161,
    Name_program: 'شوق نياز',
  },
  {
    NO: 15,
    Name_program: 'اسطوره هاي مقاومت',
  },
  {
    NO: 81,
    Name_program: 'جاودانگي',
  },
  {
    NO: 27,
    Name_program: 'اولين نماز',
  },
  {
    NO: 86,
    Name_program: 'حماسه بصيرت',
  },
  {
    NO: 166,
    Name_program: 'ضيافت نور',
  },
  {
    NO: 36,
    Name_program: 'بررسي عملکرد بانوان مرکز',
  },
  {
    NO: 224,
    Name_program: 'نماز عيد فطر',
  },
  {
    NO: 92,
    Name_program: 'خردسال استاني',
  },
  {
    NO: 75,
    Name_program: 'فصل باران',
  },
  {
    NO: 109,
    Name_program: 'رژه',
  },
  {
    NO: 90,
    Name_program: 'خونه آفتابي',
  },
  {
    NO: 22,
    Name_program: 'الگوي مصرف',
  },
  {
    NO: 123,
    Name_program: 'انرژي مثبت',
  },
  {
    NO: 3,
    Name_program: 'آفتاب توسعه',
  },
  {
    NO: 70,
    Name_program: 'تکيه محرم',
  },
  {
    NO: 104,
    Name_program: 'ذوالفقاري',
  },
  {
    NO: 152,
    Name_program: 'شلمچه',
  },
  {
    NO: 243,
    Name_program: 'همايش سراسري بسيج',
  },
  {
    NO: 40,
    Name_program: 'بسيج دانش آموزي',
  },
  {
    NO: 91,
    Name_program: 'لوفتاب',
  },
  {
    NO: 175,
    Name_program: 'فرستنده',
  },
  {
    NO: 39,
    Name_program: 'بسيج',
  },
  {
    NO: 174,
    Name_program: 'فراز',
  },
  {
    NO: 247,
    Name_program: 'واحد سيار تلويزيوني',
  },
  {
    NO: 223,
    Name_program: 'نماز جمعه',
  },
  {
    NO: 131,
    Name_program: 'سبقت مجاز',
  },
  {
    NO: 11,
    Name_program: 'روزگار اروند',
  },
  {
    NO: 129,
    Name_program: 'سالگرد جمي',
  },
  {
    NO: 176,
    Name_program: 'فرهنگ محرم',
  },
  {
    NO: 122,
    Name_program: 'رياست جمهوري',
  },
  {
    NO: 79,
    Name_program: 'جلسه مديران',
  },
  {
    NO: 26,
    Name_program: 'انقلاب',
  },
  {
    NO: 111,
    Name_program: 'رمضان',
  },
  {
    NO: 253,
    Name_program: 'يک نام يک ملت',
  },
  {
    NO: 190,
    Name_program: 'مانور',
  },
  {
    NO: 126,
    Name_program: 'زمستان طلايي',
  },
  {
    NO: 200,
    Name_program: 'مردميدان',
  },
  {
    NO: 197,
    Name_program: 'محله ما',
  },
  {
    NO: 45,
    Name_program: 'بوارده جنوبي',
  },
  {
    NO: 199,
    Name_program: 'مراسم کارون',
  },
  {
    NO: 121,
    Name_program: 'رويش',
  },
  {
    NO: 210,
    Name_program: 'من شهروند',
  },
  {
    NO: 213,
    Name_program: 'مهد قران',
  },
  {
    NO: 181,
    Name_program: 'قران',
  },
  {
    NO: 242,
    Name_program: 'همايش روحانيون',
  },
  {
    NO: 211,
    Name_program: 'مناسبتي',
  },
  {
    NO: 252,
    Name_program: 'ياريگر',
  },
  {
    NO: 238,
    Name_program: 'هم سنگران',
  },
  {
    NO: 47,
    Name_program: 'بيست',
  },
  {
    NO: 256,
    Name_program: 'کشتي صلح',
  },
  {
    NO: 17,
    Name_program: 'افتتاح تصفيه خانه آبرساني آبادان',
  },
  {
    NO: 260,
    Name_program: 'کنگره شهدا',
  },
  {
    NO: 233,
    Name_program: 'نيروي انتظامي',
  },
  {
    NO: 85,
    Name_program: 'حريم',
  },
  {
    NO: 114,
    Name_program: 'رهروان شهيد فهميده',
  },
  {
    NO: 94,
    Name_program: 'دعاي عرفه',
  },
  {
    NO: 225,
    Name_program: 'نماز عيد قربان',
  },
  {
    NO: 184,
    Name_program: 'گروه سرود',
  },
  {
    NO: 240,
    Name_program: 'همايش پياده روي',
  },
  {
    NO: 82,
    Name_program: 'چراغ',
  },
  {
    NO: 147,
    Name_program: 'شب هاي کارون',
  },
  {
    NO: 221,
    Name_program: 'نگاه ديگر',
  },
  {
    NO: 96,
    Name_program: 'دعاي کميل',
  },
  {
    NO: 149,
    Name_program: 'شبکه چهار',
  },
  {
    NO: 235,
    Name_program: 'تيزر',
  },
  {
    NO: 206,
    Name_program: 'مستند پالايشگاه',
  },
  {
    NO: 145,
    Name_program: 'شب خاطره',
  },
  {
    NO: 133,
    Name_program: 'فصل باران',
  },
  {
    NO: 95,
    Name_program: 'دعاي ندبه',
  },
  {
    NO: 55,
    Name_program: 'تبادل شهدا',
  },
  {
    NO: 203,
    Name_program: 'مستند گلافي',
  },
  {
    NO: 167,
    Name_program: 'طبيعت شهر',
  },
  {
    NO: 202,
    Name_program: 'مسابقه کشتي',
  },
  {
    NO: 164,
    Name_program: 'صفحه ورزشي',
  },
  {
    NO: 136,
    Name_program: 'فرداي بهتر',
  },
  {
    NO: 21,
    Name_program: 'اقوام ايراني',
  },
  {
    NO: 239,
    Name_program: 'همايش',
  },
  {
    NO: 83,
    Name_program: 'چشم دل',
  },
  {
    NO: 102,
    Name_program: 'ديدار با استاندار',
  },
  {
    NO: 198,
    Name_program: 'مديريت استرس',
  },
  {
    NO: 132,
    Name_program: 'سحرگاهي',
  },
  {
    NO: 150,
    Name_program: 'شبکه شما',
  },
  {
    NO: 192,
    Name_program: 'حماسه ماندگار',
  },
  {
    NO: 118,
    Name_program: 'روز قدس',
  },
  {
    NO: 13,
    Name_program: 'ارتباطات',
  },
  {
    NO: 172,
    Name_program: 'با ليگ برتر',
  },
  {
    NO: 135,
    Name_program: 'سروقامتان',
  },
  {
    NO: 142,
    Name_program: 'سيزده آبان',
  },
  {
    NO: 154,
    Name_program: 'شهادت',
  },
  {
    NO: 32,
    Name_program: 'بچه هاي اروند',
  },
  {
    NO: 245,
    Name_program: 'همکلاسي',
  },
];
