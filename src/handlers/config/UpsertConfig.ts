import { AppDataSource as db } from '../../db/datasource';
import { Dict } from '../../contants';
import { User } from '../../db/entities/user';
import { Config } from '../../db/entities/config';

const userRepo = db.getRepository(User);
const configRepo = db.getRepository(Config);

const handler = async (data: any) => {
  const { id, theme, userId, width, height } = data || {};

  let manager: User;

  if (userId) {
    manager = await userRepo.findOneBy({ id: userId });

    if (!manager) throw new Error(Dict.USER_DOES_NOT_EXIST);
  }

  if (id) {
    // update
    const config = await configRepo.findOneBy({ id });

    if (!config) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

    config.update({ theme, width, height, manager });
    await configRepo.save(config);
    return config;
  } else {
    // insert
    const config = await configRepo.save(
      new Config({ theme, manager, width, height })
    );

    if (!config) throw new Error(Dict.UNKNOWN_ERROR);

    return config;
  }
};

export const UpsertCofig: [string, any] = ['upsert-config', handler];
