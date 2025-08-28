import { Equipment } from '../../db/entities/equipment';
import { AppDataSource } from '../../db/datasource';
import { EquipmentStatusType } from '../../model/equipment-status';

const handler = async (data: any) => {
  const _eq = AppDataSource.getRepository(Equipment);
  const {
    size,
    offset,
    keyword,
    category,
    company,
    place,
    status,
    occupied = 'none',
  } = data || {};

  let query = _eq
    .createQueryBuilder('eq')
    .select('eq')
    .leftJoinAndSelect('eq.category', 'category')
    .leftJoinAndSelect('eq.company', 'company')
    .leftJoinAndSelect('eq.place', 'place')
    .orderBy('eq.createdAt', 'ASC');

  if (keyword) {
    query = query.regex(
      [
        'eq.code',
        'eq.model',
        'eq.amval',
        'eq.fanni',
        'eq.serial',
        'category.name',
        'company.name',
        'place.name',
      ],
      keyword
    );
  }

  if (place !== 'none') {
    query = query.regex(['place.id'], place);
  }

  if (company !== 'none') {
    query = query.regex(['company.id'], company);
  }

  if (category !== 'none') {
    query = query.regex(['category.id'], category);
  }

  if (status !== 0) {
    query = query.orWhere('eq.status = :status', { status });
  }

  if (occupied !== 'none') {
    query = query.orWhere('eq.occupied= :occupied', {
      occupied: occupied === 'occupied',
    });
  }

  if (size) {
    query.paginate({ offset, size });
  }

  const [_list, total] = await Promise.all([query.getMany(), query.getCount()]);

  let list = _list.map((l) => ({
    ...l,
    company: l?.company?.name,
    category: l?.category?.name,
    place: l?.place?.name,
    status: EquipmentStatusType.find((x: any) => x.No === l.status)
      ?.Name_situation,
  }));

  return { total, list };
};

export const GetEquipmentList: [string, any] = ['get-equipment-list', handler];
