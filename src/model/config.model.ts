import { IUser } from './user.model';

export interface IConfig {
  manager?: IUser;
  theme?: 'dark' | 'light';
  width?: number;
  height?: number;
}
