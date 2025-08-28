import { AppDataSource as db } from '../../db/datasource';
import { Program } from '../../db/entities/program';
import { Dict } from '../../contants';

const _pgms = db.getRepository(Program);

const handler = async (id: string) => {
  const place = await _pgms.findOneBy({ id });

  if (!place) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  return place;
};

export const GetSingleProgram: [string, any] = ['get-single-program', handler];
