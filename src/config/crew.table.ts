import { Cell, Table } from 'pdfmake-wrapper';
import { Text } from './printer';

export const CrewTable = (props?: any) => {
  const { crew, _delivaryDate } = props || {};

  const content: any[] = [
    ['نام و نام خانوادگی', ...crew?.map((x: any) => x?.user?.fullName)]

      .map(
        (x, index) =>
          new Cell(
            Text(x)
              .fontSize(index === 0 ? 6 : 7)
              .bold().end
          ).fillColor(index === 0 ? '#bdbdbd' : '#fff').end
      )
      .reverse(),
    ['سمت', ...crew?.map((x: any) => x?.role?.name || x?.user?.role?.name)]
      .map(
        (x, index) =>
          new Cell(Text(x).fontSize(6).bold().end).fillColor(
            index === 0 ? '#bdbdbd' : '#fff'
          ).end
      )
      .reverse(),
    ['تاریخ و ساعت حضور', ...crew?.map((x: any) => _delivaryDate)]
      .map(
        (x, index) =>
          new Cell(Text(x).fontSize(6).font('iransans').bold().end).fillColor(
            index === 0 ? '#bdbdbd' : '#fff'
          ).end
      )
      .reverse(),
    ['امضا', ...crew?.map((x: any) => '')]
      .map(
        (x, index) =>
          new Cell(Text(x).margin(5).fontSize(6).bold().end).fillColor(
            index === 0 ? '#bdbdbd' : '#fff'
          ).end
      )
      .reverse(),
  ];

  return new Table([
    // [
    //   new Cell(Text('تحوبل گیرندگان').fontSize(6).bold().end)
    //     .fillColor('#bdbdbd')
    //     .bold()
    //     .colSpan((crew?.length || 0) + 1)
    //     .fillColor('#bdbdbd').end,
    //   ...crew.map(() => new Cell(Text('').end).end),
    // ],
    ...content,
  ])
    .widths([...crew.map(() => '*'), 50])
    .heights([4, 4, 4, 4, 25]).end;
};
