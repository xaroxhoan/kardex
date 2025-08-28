import moment from 'moment-timezone';
import jalali from 'jalali-moment';
import 'dayjs/locale/fa';
import dayjs from 'dayjs';
import jalaliday from 'jalaliday';

dayjs.extend(jalaliday).calendar('jalali').locale('fa');

export const localDate = (d: Date, format?: string): string => {
  return jalali(d).locale('fa').format('YYYY/MM/DD');
};

export const localTime = (d: Date): string => {
  return moment(d).locale('fa').format('HH:mm');
};

export const formatDate = (d: Date): string => {
  return moment(d).locale('fa').format('YYYY/MM/DD (HH:mm)');
};

export const fixDate = (value: any) => dayjs(value);
