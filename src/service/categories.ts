import { service } from './service';

export const GetCategoriesList = (data: any) => {
  return service('get-category-list', data);
};

export const GetSingleCategory = (id: any) => {
  return service('get-single-category', id);
};

export const UpsertCategory = (data: any) => {
  return service('upsert-category', data);
};

export const RemoveCategory = (data: any) => {
  return service('remove-category', data);
};
