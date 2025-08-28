import { Unit } from '../../db/entities/unit';
import { AppDataSource as db } from '../../db/datasource';
import { Dict } from '../../contants';
import { Not } from 'typeorm';

const handler = async (data: any) => {
  const units = db.getRepository(Unit);

  const { id, name, code } = data;

  if (id) {
    // const codeExist = await units.findOneBy({ id: Not(id), code });

    // if (codeExist) throw new Error(Dict.CODE_IS_USED_BEFORE);

    const unit = await units.findOneBy({ id });

    if (!unit) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);
    unit.update({ code, name });

    await units.save(unit);
    return unit;
  } else {
    // const _exist = await units.findOneBy({ code });

    // if (_exist) throw new Error(Dict.CODE_IS_USED_BEFORE);

    const unit = await units.save({ name, code });
    return unit;
  }
};
export const UpsertUnit: [string, any] = ['upsert-unit', handler];
