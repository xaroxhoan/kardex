import { service } from './service';

export const getSignleConfig = () => {
  return service('get-single-config', {});
};

export const upsertConfig = (data: any) => {
  return service('upsert-config', data);
};
