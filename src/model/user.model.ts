import { IRole } from './role.model';
import { IUnits } from './unit.model';

export interface IUser {
  fullName?: string;
  role?: IRole;
  empNumber?: string;
  empType?: number;
  isFanni?: boolean;
  unit?: IUnits;
  password?: string;
  isAdmin?: boolean;
}
