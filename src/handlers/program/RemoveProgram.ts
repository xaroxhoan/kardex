import { Dict } from '../../contants';
import { AppDataSource as db } from '../../db/datasource';
import { Program } from '../../db/entities/program';

const _pgms = db.getRepository(Program);

const handler = async (id: string) => {
  const place = await _pgms.findOneBy({ id });

  if (!place) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  await _pgms.softRemove(place);

  return Dict.SUCCESS_MESSAGE;
};

export const RemoveProgram: [string, any] = ['remove-program', handler];
