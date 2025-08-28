import { service } from './service';

export const getOffishList = (filter: any) => {
  return service('get-offish-list', filter);
};

export const getOffishListMinimal = () => {
  return service('get-offish-list-minimal', {});
};

export const getSingleOffish = (id: string) => {
  return service('get-single-offish', id);
};

export const UpsertOffish = (data: any) => {
  return service('upsert-offish', data);
};

export const startOffihs = (data: any) => {
  return service('start-offish', data);
};

export const endOffihs = (data: any) => {
  return service('end-offish', data);
};

export const cancelOffish = (data: any) => {
  return service('cancel-offish', data);
};

export const addOffishEquipments = (data: any) => {
  return service('add-equipments', data);
};

export const deleteOffish = (id: string) => {
  return service('delete-offish', id);
};
