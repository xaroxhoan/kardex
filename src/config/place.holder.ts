import { Cell, Table } from 'pdfmake-wrapper';
import { Text } from './printer';

export const PlaceHolderTable = (size?: any) => {
  const content = new Array(size)
    .fill(`${size}`)
    .map((x) => [
      new Cell(Text(x).fontSize(6).color('#fff').bold().end).end,
      new Cell(Text(x).fontSize(6).color('#fff').bold().end).end,
    ]);

  return new Table(content)
    .widths('*')
    .heights(8)
    .layout({
      hLineColor: () => 'white',
      vLineColor: () => 'white',
    }).end;
};
