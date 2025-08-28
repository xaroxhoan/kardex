import { IEquipment } from './equipment.model';
import { IOffish } from './offish.model';

export interface IOffishEquipment {
  count?: number;

  offish: IOffish;

  equipment: IEquipment;
}
