import { User } from '../../db/entities/user';
import { AppDataSource as db } from '../../db/datasource';
import { Dict } from '../../contants';

const _users = db.getRepository(User);

const handler = async (data: any) => {
  const { password, id } = data;

  const user = await _users.findOneBy({ id });

  if (!user) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  user.password = Buffer.from(password).toString('hex');

  await _users.save(user);

  return user;
};

export const ChangePassword: [string, any] = ['change-password', handler];
