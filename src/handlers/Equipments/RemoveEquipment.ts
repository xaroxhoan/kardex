import { Equipment } from '../../db/entities/equipment';
import { AppDataSource as db } from '../../db/datasource';
import { Dict } from '../../contants';

const _eq = db.getRepository(Equipment);

const handler = async (id: string) => {
  let equipment = await _eq.findOneBy({id})

  if(!equipment) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  return Dict.SUCCESS_MESSAGE;
}

export const RemoveEquipment: [string, any] = ["remove-equipment", handler];