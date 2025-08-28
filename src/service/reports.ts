import { service } from './service';

export const getOffishReports = (day: number) => {
  return service('get-offish-reports', day);
};

export const getTableCount = () => {
  return service('tables-count', {});
};

export const getOffihDeliveryByHours = () => {
  return service('get-offish-delivery-by-hour', {});
};
