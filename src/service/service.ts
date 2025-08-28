import { Dict } from '../contants';
import { toast } from 'react-toastify';

export const service = async (key: string, data: any) => {
  try {
    const res = await window?.electron?.ipcRenderer?.call(key, data);

    if (res.status) {
      if (typeof res?.payload === 'string')
        toast(res.payload, {
          type: 'success',
          position: 'bottom-left',
        });
      return res?.payload || '';
    }

    if (typeof res?.message === 'string')
      toast(res.message, {
        type: 'error',
        position: 'bottom-left',
      });
  } catch (err: any) {
    console.log({ err });
    toast(Dict.UNKNOWN_ERROR, {
      type: 'error',
      position: 'bottom-left',
    });
  }
};
