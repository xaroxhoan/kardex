import { Unit } from '../../db/entities/unit';
import { AppDataSource as db } from '../../db/datasource';

const handler = async (data: any) => {
  const units = db.getRepository(Unit);

  const { size, offset = 1, keyword } = data || {};

  let query = units
    .createQueryBuilder('unit')
    .select('unit')
    .orderBy('unit.code', 'ASC');

  if (keyword) {
    query = query.regex(['unit.name', 'unit.code'], keyword);
  }

  if (size) {
    query = query.paginate({ offset, size });
  }

  let [list, total] = await Promise.all([query.getMany(), query.getCount()]);

  return { total, list };
};
export const GetUnitList: [string, any] = ['get-unit-list', handler];
