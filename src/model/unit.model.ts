import { IUser } from './user.model';

export interface IUnits {
  name?: string;
  code?: string;

  users?: IUser[];
}
