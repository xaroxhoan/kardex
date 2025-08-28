import { AppDataSource } from '../../db/datasource';
import { Dict } from '../../contants';
import { Category } from '../../db/entities/category';

const _categories = AppDataSource.getRepository(Category);

const handler = async (id: string) => {
  const category = await _categories.findOneBy({ id });

  if (!category) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  await _categories.softRemove(category);

  return Dict.SUCCESS_MESSAGE;
};

export const RemoveCategory: [string, any] = ['remove-category', handler];
