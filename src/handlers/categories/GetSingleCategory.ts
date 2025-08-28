import { Dict } from '../../contants';
import { AppDataSource as db } from '../../db/datasource';
import { Category } from '../../db/entities/category';

const _categories = db.getRepository(Category);

const handler = async (id: string) => {
  const category = await _categories.findOneBy({ id });

  if (!category) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  return category;
};

export const GetSingleCategory: [string, any] = [
  'get-single-category',
  handler,
];
