import { Company } from '../../db/entities/company';
import { AppDataSource } from '../../db/datasource';
import { Dict } from '../../contants';

const _companies = AppDataSource.getRepository(Company);

const handler = async (id: string) => {
  const company = await _companies.findOneBy({ id });

  if (!company) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  await _companies.softRemove(company);

  return Dict.SUCCESS_MESSAGE;
};

export const RemoveCompany: [string, any] = ['remove-company', handler];
