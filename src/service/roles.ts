import {service} from "./service";

export const GetRolesList = (data: any) => {
  return service('get-role-list', data);
};

export const GetSingleRole = (id: string) => {
  return service('get-single-role', id);
};

export const UpsertRole = (data: any) => {
  return service('upsert-role', data);
};

export const RemoveRole = (id: string) => {
  return service('remove-role', id);
};