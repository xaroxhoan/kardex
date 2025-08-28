import { IOffish } from './offish.model';
import { IUser } from './user.model';

export interface IOffishDesicription {
  content: string;

  offish: IOffish;

  descriptor: IUser;
}
