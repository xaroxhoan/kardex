import { Equipment } from '../../db/entities/equipment';
import { AppDataSource as db } from '../../db/datasource';
import { Place } from '../../db/entities/place';
import { Company } from '../../db/entities/company';
import { Category } from '../../db/entities/category';
import { Not } from 'typeorm';
import { Dict } from '../../contants';

const _eq = db.getRepository(Equipment);
const _places = db.getRepository(Place);
const _categories = db.getRepository(Category);
const _componies = db.getRepository(Company);

const handler = async (data: any) => {
  const {
    id,
    companyId,
    categoryId,
    placeId,
    code,
    amval,
    serial,
    description,
    fanni,
    model,
    status,
    unique,
  } = data || {};

  const place = await _places.findOneBy({ id: placeId });
  const category = await _categories.findOneBy({ id: categoryId });
  const company = await _componies.findOneBy({ id: companyId });

  if (id) {
    // const exist = await _eq.findOneBy({id: Not(id), code});

    // if(exist) throw new Error(Dict.CODE_IS_USED_BEFORE);

    const equipment = await _eq.findOneBy({ id });

    if (!equipment) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

    equipment.update({
      code,
      amval,
      serial,
      description,
      fanni,
      model,
      status,
      unique,
    });

    if (place) {
      equipment.place = place;
    }

    if (category) {
      equipment.category = category;
    }

    if (company) {
      equipment.company = company;
    }

    await _eq.save(equipment);

    return equipment;
  } else {
    // const _exist = await _eq.findOneBy({code});

    // if(_exist) throw new Error(Dict.CODE_IS_USED_BEFORE);

    const equipment = new Equipment({
      code,
      amval,
      serial,
      description,
      fanni,
      model,
      status,
      unique,
    });

    if (place) {
      equipment.place = place;
    }

    if (category) {
      equipment.category = category;
    }

    if (company) {
      equipment.company = company;
    }

    await _eq.save(equipment);

    return equipment;
  }
};

export const UpsertEquipment: [string, any] = ['upsert-equipment', handler];
