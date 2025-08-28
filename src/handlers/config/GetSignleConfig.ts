import { AppDataSource as db } from '../../db/datasource';
import { Config } from '../../db/entities/config';

const _db = db.getRepository(Config);

const handler = async () => {
  const config = await _db.find({
    relations: {
      manager: true,
    },
  });
  return config[0];
};

export const GetSingleConfig: [string, any] = ['get-single-config', handler];
