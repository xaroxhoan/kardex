import { User } from '../../db/entities/user';
import { AppDataSource as db } from '../../db/datasource';
import { Dict } from '../../contants';

const _users = db.getRepository(User);

const handler = async (id: string) => {
  const user = await _users.findOneBy({ id });

  if (!user) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  user.password = Buffer.from('123456').toString('hex');

  await _users.save(user);

  return Dict.SUCCESS_MESSAGE;
};

export const ResetPassword: [string, any] = ['reset-password', handler];
