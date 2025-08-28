import { service } from './service';

export const upsertUser = (data: any) => {
  return service('upsert-user', data);
};

export const getUserList = (data: any) => {
  return service('get-users', data);
};

export const getSingleUser = (id: any) => {
  return service('get-single-user', id);
};

export const removeUser = (id: any) => {
  return service('remove-user', id);
};

export const changePassword = (data: any) => {
  return service('change-password', data);
};

export const resetPassword = (id: string) => {
  return service('reset-password', id);
};
