import { Offish } from '../../db/entities/offish';
import { AppDataSource as db } from '../../db/datasource';

const _offishes = db.getRepository(Offish);

const handler = async (props: any) => {
  const { size = 10, offset = 1 } = props || {};

  let query = _offishes
    .createQueryBuilder('offish')
    .leftJoinAndSelect('offish.crew', 'crew')
    .leftJoinAndSelect('crew.user', 'crewUser')
    .orderBy('offish.updatedAt', 'DESC')
    .select(['offish', 'crew', 'crewUser'])
    .andWhere('offish.status IN(:...status)', { status: [1, 2] });

  let [list, total] = await Promise.all([
    query.paginate({ size, offset }).getMany(),
    query.getCount(),
  ]);

  return { total, list };
};

export const GetOffishListMinimal: [string, any] = [
  'get-offish-list-minimal',
  handler,
];
