import { Dict } from '../../contants';
import { Offish } from '../../db/entities/offish';
import { AppDataSource as db } from '../../db/datasource';

const _offishes = db.getRepository(Offish);

const handler = async (id: string) => {
  let offish = await _offishes.findOneBy({ id });

  if (!offish) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  await _offishes.softRemove(offish);

  return Dict.SUCCESS_MESSAGE;
};

export const DeleteOffish: [string, any] = ['delete-offish', handler];
