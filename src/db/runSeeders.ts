import { runSeeder } from 'typeorm-extension';
import { AppDataSource as db } from './datasource';
import UnitSeeder from './seeders/UnitSeeder';
import ConfigSeeder from './seeders/ConfigSeeder';

export const runAllSeeders = async () => {
  await runSeeder(db, UnitSeeder);
  await runSeeder(db, ConfigSeeder);
};
