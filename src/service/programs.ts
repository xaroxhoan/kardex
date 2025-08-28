import { service } from './service';

export const GetProgramList = (data: any) => {
  return service('get-program-list', data);
};

export const GetSingleProgram = (id: string) => {
  return service('get-single-program', id);
};

export const UpsertProgram = (data: any) => {
  return service('upsert-program', data);
};

export const RemoveProgram = (id: string) => {
  return service('remove-program', id);
};
