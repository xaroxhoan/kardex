import { Equipment } from '../../db/entities/equipment';
import { AppDataSource as db } from '../../db/datasource';
import { Dict } from '../../contants';

const _eq = db.getRepository(Equipment);

const handler = async (id: string) => {
  let equipment = await _eq
    .createQueryBuilder('eq')
    .select('eq')
    .leftJoinAndSelect('eq.category', 'category')
    .leftJoinAndSelect('eq.company', 'company')
    .leftJoinAndSelect('eq.place', 'place')
    .where('eq.id = :id', {id})
    .getOne()

  if(!equipment) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  return equipment;
}

export const GetSingleEquipment: [string, any] = ["get-single-equipment", handler];