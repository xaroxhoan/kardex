import { Offish } from '../../db/entities/offish';
import { AppDataSource as db } from '../../db/datasource';
import { Dict } from '../../contants';

const _offishes = db.getRepository(Offish);

const handler = async (id: string) => {
  let offish: any = await _offishes
    .createQueryBuilder('offish')
    .leftJoinAndSelect('offish.program', 'program')
    .leftJoinAndSelect('offish.producer', 'producer')
    .leftJoinAndSelect('offish.receiptor', 'receiptor')
    .leftJoinAndSelect('offish.delivery', 'delivery')
    .leftJoinAndSelect('offish.unit', 'unit')
    .leftJoinAndSelect('offish.equipments', 'eq')
    .leftJoinAndSelect('eq.equipment', 'equipment')
    .leftJoinAndSelect('equipment.company', 'company')
    .leftJoinAndSelect('equipment.category', 'category')
    .leftJoinAndSelect('equipment.place', 'place')
    .leftJoinAndSelect('offish.crew', 'crew')
    .leftJoinAndSelect('crew.user', 'crewUser')
    .leftJoinAndSelect('crew.role', 'crewRole')
    .leftJoinAndSelect('crewUser.role', 'crewUserRole')
    .where('offish.id = :id', { id })
    .select([
      'offish',
      'program',
      'producer',
      'receiptor',
      'delivery',
      'unit',
      'equipment',
      'crew',
      'company',
      'category',
      'place',
      'crewUser',
      'crewRole',
      'eq',
      'crewUserRole',
    ])
    .getOne();

  if (!offish) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  offish = {
    ...offish,
    equipments: offish.equipments.map((x: any) => ({
      count: x.count,
      ...x.equipment,
    })),
  };

  return offish;
};

export const GetSingleOffish: [string, any] = ['get-single-offish', handler];
