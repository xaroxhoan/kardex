import { Place } from '../../db/entities/place';
import { AppDataSource } from '../../db/datasource';

const handler = async (data: any) => {
  const _places = AppDataSource.getRepository(Place);
  const { size, offset, keyword } = data || {};

  let query = _places
    .createQueryBuilder('place')
    .select('place', 'ASC')
    .orderBy('place.code', 'DESC');

  if (keyword) {
    query = query.regex(['place.code', 'place.name'], keyword);
  }

  if (size) {
    query = query.paginate({ offset, size });
  }

  let [list, total] = await Promise.all([query.getMany(), query.getCount()]);

  return { total, list };
};

export const GetPlacesList: [string, any] = ['get-place-list', handler];
