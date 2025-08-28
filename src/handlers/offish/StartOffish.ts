import { Offish } from '../../db/entities/offish';
import { User } from '../../db/entities/user';
import { AppDataSource as db } from '../../db/datasource';
import { Dict } from '../../contants';

const _offishes = db.getRepository(Offish);
const _users = db.getRepository(User);

const handler = async (data: any) => {
  const { id, deliverer } = data || {};

  console.log('***********************************', deliverer);

  const offish = await _offishes.findOneBy({ id });
  const _deliverer = await _users.findOneBy({ id: deliverer });

  if (!offish) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  offish.status = 2;
  offish.deliveryDate = new Date();
  offish.delivery = _deliverer;
  await _offishes.save(offish);

  return Dict.SUCCESS_MESSAGE;
};
export const StartOffish: [string, any] = ['start-offish', handler];
