import { User } from '../../db/entities/user';
import { Unit } from '../../db/entities/unit';
import { AppDataSource as db } from '../../db/datasource';
import { Dict } from '../../contants';
import { Role } from '../../db/entities/role';

const handler = async (data: any) => {
  const _users = await db.getRepository(User);
  const _units = await db.getRepository(Unit);
  const _roles = await db.getRepository(Role);

  const {
    id,
    fullName,
    empNumber,
    empType,
    isFanni,
    roleId,
    unitId,
    isAdmin = false,
  } = data || {};

  const unit = await _units.findOneBy({ id: unitId });

  const role = await _roles.findOneBy({ id: roleId });

  if (id) {
    const user = await _users.findOneBy({ id });

    if (!user) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);
    user.update({ fullName, empNumber, empType, isFanni, role, isAdmin });

    if (unit) {
      user.unit = unit;
    }

    const result = await _users.save(user);
    return result;
  } else {
    const user = new User({
      fullName,
      empNumber,
      empType,
      isFanni,
      role,
      isAdmin,
    });

    if (unit) {
      user.unit = unit;
    }

    await _users.save(user);

    return Dict.SUCCESS_MESSAGE;
  }
};
export const upsertUser: [string, any] = ['upsert-user', handler];
