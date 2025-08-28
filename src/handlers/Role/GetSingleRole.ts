import { AppDataSource as db } from '../../db/datasource';
import { Dict } from '../../contants';
import { Role } from '../../db/entities/role';

const _roles = db.getRepository(Role);

const handler = async (id: string) => {
  const role = await _roles.findOneBy({ id });

  if (!role) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  return role;
};

export const GetSingleRole: [string, any] = ['get-single-role', handler];
