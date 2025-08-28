import { Company } from '../../db/entities/company';
import { AppDataSource } from '../../db/datasource';

const _companies = AppDataSource.getRepository(Company);

const handler = async (data: any) => {
  const { size, offset, keyword } = data || {};

  let query = _companies
    .createQueryBuilder('co')
    .select('co')
    .orderBy('co.code', 'DESC');

  if (keyword) {
    query = query.regex(['co.code', 'co.name'], keyword);
  }

  if (size) {
    query = query.paginate({ offset, size });
  }

  let [list, total] = await Promise.all([query.getMany(), query.getCount()]);

  return { total, list };
};

export const GetCompaniesList: [string, any] = ['get-company-list', handler];
