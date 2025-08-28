import { Offish } from '../../db/entities/offish';
import { AppDataSource as db } from '../../db/datasource';

const _offishes = db.getRepository(Offish);

const handler = async (props: any) => {
  const {
    size = 10,
    offset = 1,
    keyword,
    status,
    from,
    to,
    producers,
    deliveries,
    receiptors,
    companies,
    categories,
    programs,
    crew,
  } = props || {};

  let query = _offishes
    .createQueryBuilder('offish')
    .leftJoinAndSelect('offish.program', 'program')
    .leftJoinAndSelect('offish.equipments', 'eq')
    .leftJoinAndSelect('eq.equipment', 'equipment')
    .leftJoinAndSelect('offish.descriptions', 'description')
    .leftJoinAndSelect('description.descriptor', 'descriptor')
    .leftJoinAndSelect('offish.producer', 'producer')
    .leftJoinAndSelect('offish.receiptor', 'receiptor')
    .leftJoinAndSelect('offish.manager', 'manager')
    .leftJoinAndSelect('offish.creator', 'creator')
    .leftJoinAndSelect('offish.delivery', 'delivery')
    .leftJoinAndSelect('offish.revoker', 'revoker')
    .leftJoinAndSelect('offish.unit', 'unit')
    .leftJoinAndSelect('equipment.company', 'company')
    .leftJoinAndSelect('equipment.category', 'category')
    .leftJoinAndSelect('equipment.place', 'place')
    .leftJoinAndSelect('offish.crew', 'crew')
    .leftJoinAndSelect('crew.user', 'crewUser')
    .leftJoinAndSelect('crew.role', 'crewRole')
    .leftJoinAndSelect('crewUser.role', 'crewUserRole')
    .orderBy('offish.updatedAt', 'DESC')
    .select([
      'offish',
      'program',
      'producer',
      'receiptor',
      'delivery',
      'equipment',
      'crew',
      'company',
      'category',
      'crewUser',
      'crewRole',
      'unit',
      'eq',
      'manager',
      'creator',
      'description',
      'descriptor',
      'revoker',
      'crewUserRole',
    ]);

  if (keyword && keyword !== '') {
    query = query.regex(
      [
        'offish.uniqueNumber',
        'equipment.fanni',
        'equipment.amval',
        'equipment.model',
        'equipment.serial',
        'producer.fullName',
        'producer.empNumber',
        'company.name',
        'category.name',
        'place.name',
        'program.name',
        'unit.name',
        'crewUser.fullName',
        'crewUser.empNumber',
        'crewRole.name',
      ],
      keyword
    );
  }

  if (from !== null || to !== null) {
    query = query.dateRange('offish.deliveryDate', {
      fromDate: from,
      toDate: to,
    });
  }

  if (status) {
    query = query.andWhere('offish.status IN(:...status)', { status });
  }

  if (producers && producers.length !== 0) {
    query = query.andWhere('producer.id IN(:...producers)', { producers });
  }

  if (categories && categories.length !== 0) {
    query = query.andWhere('category.id IN(:...categories)', { categories });
  }

  if (companies && companies.length !== 0) {
    query = query.andWhere('company.id IN(:...companies)', { companies });
  }

  if (programs && programs.length !== 0) {
    query = query.andWhere('program.id IN(:...programs)', { programs });
  }

  if (crew && crew.length !== 0) {
    query = query.andWhere('crewUser.id IN(:...crew)', { crew });
  }

  if (deliveries && deliveries.length !== 0) {
    query = query.andWhere('delivery.id IN(:...deliveries)', { deliveries });
  }

  if (receiptors && receiptors.length !== 0) {
    query = query.andWhere('receiptor.id IN(:...receiptors)', { receiptors });
  }

  let [list, total] = await Promise.all([
    query.paginate({ size, offset }).getMany(),
    query.getCount(),
  ]);

  list = list.map((x: any) => ({
    ...x,
    equipments: x?.equipments?.map((e: any) => ({
      count: e.count,
      ...e?.equipment,
    })),
  }));

  return { total, list };
};

export const GetOffishList: [string, any] = ['get-offish-list', handler];
