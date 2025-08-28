import { Offish } from '../../db/entities/offish';
import { User } from '../../db/entities/user';
import { AppDataSource as db } from '../../db/datasource';
import { Dict } from '../../contants';

const _offishes = db.getRepository(Offish);
const _users = db.getRepository(User);

const handler = async (data: any) => {
  const { id, recieptor } = data || {};

  const offish = await _offishes.findOneBy({ id });
  const _receiptor = await _users.findOneBy({ id: recieptor });

  if (!offish) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  offish.status = 3;
  offish.receiptor = _receiptor;
  offish.receiptionDate = new Date();
  await _offishes.save(offish);

  return Dict.SUCCESS_MESSAGE;
};
export const EndOffish: [string, any] = ['end-offish', handler];
