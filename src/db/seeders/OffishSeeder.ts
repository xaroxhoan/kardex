import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';

export default class OffishSeeder implements Seeder {
  async run(dataSource: DataSource): Promise<any> {}
}
