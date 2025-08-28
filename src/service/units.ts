import { service } from './service';

export const upsertUnit = (data: any) => {
  return service('upsert-unit', data);
};

export const getUnitList = (query: any) => {
  return service('get-unit-list', query);
};

export const removeUnit = (id: string) => {
  return service('remove-unit', id);
};

export const getSingleUnit = (id: string) => {
  return service('get-single-unit', id);
};