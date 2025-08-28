import {Dict} from "../../contants";
import { AppDataSource as db } from "../../db/datasource";
import { Unit } from "../../db/entities/unit";

const _units = db.getRepository(Unit)

const handler = async (id:string) => {
  if(!id) throw new Error(Dict.BAD_REQUEST);

  const unit = await _units.findOneBy({id});

  if(!unit) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  await _units.softRemove(unit);

  return Dict.SUCCESS_MESSAGE

}
export const RemoveUnit: [string, any ] = ["remove-unit", handler];