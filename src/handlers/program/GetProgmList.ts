import { AppDataSource } from '../../db/datasource';
import { Program } from '../../db/entities/program';

const handler = async (data: any) => {
  const _pgms = AppDataSource.getRepository(Program);
  const { size, offset = 1, keyword } = data || {};

  let query = _pgms
    .createQueryBuilder('program')
    .select('program')
    .orderBy('program.code', 'DESC');

  if (keyword) {
    query = query.regex(['code', 'name'], keyword);
  }

  if (size) {
    query = query.paginate({ offset, size });
  }

  let [list, total] = await Promise.all([query.getMany(), query.getCount()]);

  return { total, list };
};

export const GetProgramList: [string, any] = ['get-program-list', handler];
