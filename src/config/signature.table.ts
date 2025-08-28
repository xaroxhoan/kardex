import { Cell, Table } from 'pdfmake-wrapper';
import { Text } from './printer';

export const SignatueTable = (props?: any, data?: any) => {
  const { fullName } = props || {};

  return new Table([
    [
      new Cell(Text('متصدی حراست').end).fontSize(8).end,
      new Cell(Text('مدیر فنی').end).fontSize(8).end,
      new Cell(Text('مسئول تجهیزات').end).fontSize(8).end,
    ],
    [
      new Cell(Text('').fontSize(8).bold().end).end,
      new Cell(
        Text(data?.manager?.fullName || '')
          .fontSize(8)
          .bold().end
      ).end,
      new Cell(
        Text(fullName || '')
          .fontSize(8)
          .bold().end
      ).end,
    ],
  ])
    .layout('noBorders')
    .widths('*')
    .heights(8).end;
};
