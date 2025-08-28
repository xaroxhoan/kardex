import { service } from './service';

export const GetPlacesList = (data: any) => {
  return service('get-place-list', data);
};

export const GetSinglePlace = (id: string) => {
  return service('get-single-place', id);
};

export const UpsertPlace = (data: any) => {
  return service('upsert-place', data);
};

export const RemovePlace = (id: string) => {
  return service('remove-place', id);
};
