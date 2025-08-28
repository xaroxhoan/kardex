import { Config } from '../entities/config';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';

export default class ConfigSeeder implements Seeder {
  async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager
  ): Promise<any> {
    const configs = dataSource.getRepository(Config);

    const count = await configs.count();

    if (count === 0) {
      await configs.save({ theme: 'light', width: 1024, height: 650 });
    }
  }
}
