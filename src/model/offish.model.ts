import { IEquipment } from './equipment.model';
import { IOffishEquipment } from './offish-equipments.model';
import { IProgram } from './program.model';
import { IUnits } from './unit.model';
import { IUser } from './user.model';

export interface IOffish {
  title?: string;
  code?: string;
  uniqueNumber?: string;
  status?: number;
  description?: string;
  fromDate?: any;
  toDate?: any;
  deliveryDate?: any;
  delivery?: IUser;
  receiptor?: IUser;
  program?: IProgram;
  producer?: IUser;
  unit?: IUnits;
  equipments?: Array<IOffishEquipment>;
  crew?: Array<any>;
  revoker?: IUser;
  revokeDate?: any;
}
