import { Role } from '../../db/entities/role';
import { AppDataSource } from '../../db/datasource';

const _roles = AppDataSource.getRepository(Role);

const handler = async (data: any) => {
  const { size, offset, keyword } = data || {};

  let query = _roles
    .createQueryBuilder('role')
    .select('role', 'ASC')
    .orderBy('role.code', 'DESC');

  if (keyword) {
    query = query.regex(['role.code', 'role.name'], keyword);
  }

  if (size) {
    query = query.paginate({ offset, size });
  }

  let [list, total] = await Promise.all([query.getMany(), query.getCount()]);

  return { total, list };
};

export const GetRolesList: [string, any] = ['get-role-list', handler];
