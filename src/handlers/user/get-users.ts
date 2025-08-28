import { User } from '../../db/entities/user';
import { AppDataSource as db } from '../../db/datasource';

const _users = db.getRepository(User);

const handler = async (data: any) => {
  const { size, offset = 1, status, keyword, unit, empType } = data || {};

  let query = _users
    .createQueryBuilder('user')
    .select('user')
    .leftJoinAndSelect('user.unit', 'unit')
    .leftJoinAndSelect('user.role', 'role')
    .orderBy('user.createdAt', 'ASC');

  if (keyword) {
    query = query.regex(['role.name', 'fullName', 'empType'], keyword);
  }

  if (status && status !== 'none') {
    query = query.andWhere('user.isFanni = :isFanni', {
      isFanni: status === 'fanni',
    });
  }

  if (empType && empType !== 'none') {
    query = query.andWhere('user.empType = :empType', {
      empType,
    });
  }

  if (unit && unit !== 'none') {
    query = query.andWhere('unit.id = :unit', {
      unit,
    });
  }

  if (size) {
    query = query.paginate({ offset, size });
  }

  const [list, total] = await Promise.all([query.getMany(), query.getCount()]);

  return { total, list };
};
export const getUsers: [string, any] = ['get-users', handler];
