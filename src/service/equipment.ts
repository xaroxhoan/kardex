import { service } from './service';

export const GetEquipmentList = (data: any) => {
  return service('get-equipment-list', data);
};

export const GetSingleEquipment = (id: string) => {
  return service('get-single-equipment', id);
};

export const UpsertEquipment = (data: any) => {
  return service('upsert-equipment', data);
};

export const RemoveEquipment = (id: string) => {
  return service('remove-equipment', id);
};
