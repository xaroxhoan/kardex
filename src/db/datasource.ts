import 'reflect-metadata';
import { User } from './entities/user';
import { DataSource, DataSourceOptions } from 'typeorm';
import { Unit } from './entities/unit';
import { Category } from './entities/category';
import { Company } from './entities/company';
import { Equipment } from './entities/equipment';
import { Place } from './entities/place';
import { Program } from './entities/program';
import { Offish } from './entities/offish';
import { Role } from './entities/role';
import { OffishCrew } from './entities/offish-crew';
import { Config } from './entities/config';
import { OffishEquipment } from './entities/offish-equipment';
import { OffishDescription } from './entities/offish-description';

export const options: DataSourceOptions = {
  type: 'sqlite',
  database: 'database.db',
  synchronize: true,
  logging: true,
  entities: [
    Unit,
    User,
    Category,
    Company,
    Equipment,
    Place,
    Program,
    Offish,
    Role,
    OffishCrew,
    OffishEquipment,
    OffishDescription,
    Config,
  ],
};

export const AppDataSource = new DataSource(options);
