import { Offish } from '../../db/entities/offish';
import { AppDataSource as db } from '../../db/datasource';
import { Dict } from '../../contants';
import { User } from '../../db/entities/user';

const _offishes = db.getRepository(Offish);
const _users = db.getRepository(User);

const handler = async (data: any) => {
  const { id, revokerId } = data || {};
  const offish = await _offishes.findOneBy({ id });
  const revoker = await _users.findOneBy({ id: revokerId });

  if (!offish) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  offish.update({
    status: 4,
    revokeDate: new Date(),
    revoker,
  });

  await offish.save();

  return Dict.SUCCESS_MESSAGE;
};

export const CancelOffish: [string, any] = ['cancel-offish', handler];
