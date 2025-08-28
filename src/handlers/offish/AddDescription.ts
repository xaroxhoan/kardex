import { AppDataSource as db } from '../../db/datasource';
import { User } from '../../db/entities/user';
import { Offish } from '../../db/entities/offish';
import { Dict } from '../../contants';
import { OffishDescription } from '../../db/entities/offish-description';

const _offishes = db.getRepository(Offish);
const _users = db.getRepository(User);
const _descriptios = db.getRepository(OffishDescription);

const handler = async (data: any) => {
  const { content, offishId, userId } = data || {};

  const offish = await _offishes.findOneBy({ id: offishId });
  const descriptor = await _users.findOneBy({ id: userId });

  await _descriptios.save(
    new OffishDescription({ content, offish, descriptor })
  );

  return Dict.SUCCESS_MESSAGE;
};

export const AddDescription: [string, any] = ['add-description', handler];
