import { User } from '../../db/entities/user';
import { AppDataSource as db } from '../../db/datasource';
import { Dict } from '../../contants';

const _users = db.getRepository(User);

const handler = async (id: string) => {
  const user = await _users
    .createQueryBuilder('user')
    .select('user')
    .leftJoinAndSelect('user.unit', 'unit')
    .leftJoinAndSelect('user.role', 'role')
    .where('user.id = :id', { id })
    .getOne();

  if (!user) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  return user;
};

export const GetSingleUser: [string, any] = ['get-single-user', handler];
