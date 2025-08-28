import { AppDataSource } from '../../db/datasource';
import { Not } from 'typeorm';
import { Dict } from '../../contants';
import { Category } from '../../db/entities/category';

const _db = AppDataSource.getRepository(Category);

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

export const UpsertCategory: [string, any] = ['upsert-category', handler];
