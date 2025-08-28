import { Dict } from '../../contants';
import { AppDataSource as db } from '../../db/datasource';
import { Program } from '../../db/entities/program';
import { Not } from 'typeorm';

const _db = db.getRepository(Program);

const handler = async (data: any) => {
  const { id, name, code } = data;

  if (id) {
    // const codeExist = await _db.findOneBy({ id: Not(id), code });

    // if (codeExist) throw new Error(Dict.CODE_IS_USED_BEFORE);

    const item = await _db.findOneBy({ id });

    if (!item) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);
    item.update({ code, name });

    await _db.save(item);
    return item;
  } else {
    // const _exist = await _db.findOneBy({ code });

    // if (_exist) throw new Error(Dict.CODE_IS_USED_BEFORE);

    const item = await _db.save({ name, code });
    return item;
  }
};

export const UpsertProgram: [string, any] = ['upsert-program', handler];
