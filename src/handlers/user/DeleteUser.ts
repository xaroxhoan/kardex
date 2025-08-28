import { User } from '../../db/entities/user';
import { AppDataSource as db } from '../../db/datasource';
import { Dict } from '../../contants';

const _users = db.getRepository(User);

const handler = async (id: string) => {
  if (!id) throw new Error(Dict.BAD_REQUEST);

  const user = await _users.findOneBy({ id });

  if (!user) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  await _users.softRemove(user);

  return Dict.SUCCESS_MESSAGE;
};

export const RemoveUser: [string, any] = ['remove-user', handler];
