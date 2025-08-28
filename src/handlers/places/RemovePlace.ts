import { Place } from '../../db/entities/place';
import { AppDataSource as db } from '../../db/datasource';
import { Dict } from '../../contants';

const _places = db.getRepository(Place);

const handler = async (id: string) => {
  const place = await _places.findOneBy({ id });

  if (!place) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  await _places.softRemove(place);

  return Dict.SUCCESS_MESSAGE;
};

export const RemovePlace: [string, any] = ['remove-place', handler];
