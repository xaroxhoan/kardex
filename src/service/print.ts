import { PlaceHolderTable } from '../config/place.holder';
import { CrewTable } from '../config/crew.table';
import { DeviceTable } from '../config/device.table';
import { PrintPageHeader } from '../config/page.header';
import { pdf as makePdf, Text } from '../config/printer';
import { ICreatePDF, Stack, Table, Txt } from 'pdfmake-wrapper';
import { SignatueTable } from '../config/signature.table';
import { getSingleOffish } from './offish';

export const printOffish = async (
  _equipments: any[],
  delivery: any,
  offish: any,
  data?: any
) => {
  console.log({ e: _equipments });
  let equipments = _equipments?.sort((e1, e2) =>
    Number(e1?.category?.code) !== Number(e2?.category?.code) ? 1 : 0
  );
  console.log({ e: equipments });

  const PLACEHOLDER_LENGTH = equipments.length > 12 ? 21 : 23;

  const report1 = new Stack([
    await PrintPageHeader(offish),
    DeviceTable(equipments),
    PlaceHolderTable(PLACEHOLDER_LENGTH - equipments?.length || 0),
    CrewTable(offish),
    SignatueTable(delivery, data),
  ]).end;

  const report2 = new Stack([
    await PrintPageHeader(offish),
    DeviceTable(equipments),
    PlaceHolderTable(PLACEHOLDER_LENGTH - equipments?.length || 0),
    CrewTable(offish),
    SignatueTable(delivery, data),
  ]).end;

  let pdf = makePdf();

  pdf.pageSize('A4');
  pdf.pageMargins(0);
  pdf.pageOrientation('landscape');

  pdf.add(
    new Table([[report1, report2]])
      .widths(['*', '*'])
      .heights([575, 575])
      .margin(10)
      .layout({
        hLineColor: () => 'white',
        vLineColor: (rIndex, node, cIndex) => {
          return rIndex === 1 ? 'black' : 'white';
        },
        vLineStyle: (rIndex, node, cIndex) => {
          return rIndex === 1 ? { dash: { length: 4, space: 2 } } : null;
        },
      }).end
  );

  const p = pdf.create();

  const url = await createUrl(p);

  return url;
};

async function createUrl(pdf: ICreatePDF) {
  return new Promise((resolve, reject) => {
    try {
      pdf.getDataUrl((url) => {
        resolve(url);
      });
    } catch (err) {
      reject('');
    }
  });
}
