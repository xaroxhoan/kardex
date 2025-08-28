import { Dict } from '../../contants';
import { pdf } from '../../config/printer';

export const PrintOffish = async (id: string, window?: any) => {
  // console.log({ window });
  // pdf.add('سلام دنیا');
  // pdf.pageSize('A4');
  // pdf.pageOrientation('landscape');
  // const _pdf = pdf.create();
  // await _pdf.print({}, window);

  return Dict.SUCCESS_MESSAGE;
};
