import { service } from './service';

export const GetCompaniesList = (data: any) => {
  return service('get-company-list', data);
};

export const GetSingleCompany = (id: any) => {
  return service('get-single-company', id);
};

export const UpsertCompany = (data: any) => {
  return service('upsert-company', data);
};

export const RemoveCompany = (data: any) => {
  return service('remove-company', data);
};
