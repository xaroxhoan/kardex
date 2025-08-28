import { Category } from '../../db/entities/category';
import { AppDataSource } from '../../db/datasource';

const handler = async (data: any) => {
  const _categories = AppDataSource.getRepository(Category);
  const { size, offset, keyword } = data || {};

  let query = _categories
    .createQueryBuilder('category')
    .select('category')
    .orderBy('category.code', 'DESC');

  if (keyword) {
    query = query.regex(['category.code', 'category.name'], keyword);
  }

  if (size) {
    query = query.paginate({ offset, size });
  }

  let [list, total] = await Promise.all([query.getMany(), query.getCount()]);

  return { total, list };
};

export const GetCategoriesList: [string, any] = ['get-category-list', handler];
