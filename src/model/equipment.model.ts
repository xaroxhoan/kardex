import { ICategory } from './category.model';
import { ICompany } from './company.model';
import { IPlace } from './place.model';

export interface IEquipment {
  code?: string;
  model?: string;
  amval?: string;
  status?: number;
  fanni?: string;
  serial?: string;
  description?: string;
  company?: ICompany;
  category?: ICategory;
  place?: IPlace;
  occupied?: boolean;
  unique: boolean;
}
