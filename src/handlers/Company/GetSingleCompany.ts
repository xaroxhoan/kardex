import { Company } from '../../db/entities/company';
import { AppDataSource } from '../../db/datasource';
import { Dict } from '../../contants';

const _companies = AppDataSource.getRepository(Company);

const handler = async (id: string) => {
  const company = await _companies.findOneBy({ id });

  if (!company) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  return company;
};

export const GetSingleCompany: [string, any] = ['get-single-company', handler];
