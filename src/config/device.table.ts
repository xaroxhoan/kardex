import { Cell, Table } from 'pdfmake-wrapper';
import { Text } from './printer';
import { truncate } from './helper';

const FONT_SIZE: number = 7;

const header = [
  {
    title: 'ردیف',
    width: 15,
  },
  {
    title: 'کدفنی',
    width: 35,
  },
  {
    title: 'دستگاه',
    width: '*',
  },
  {
    title: 'شرکت',
    width: 50,
  },
  {
    title: 'مدل',
    width: '*',
  },
  {
    title: 'اموال',
    width: 40,
  },
  {
    title: 'تعداد',
    width: 15,
  },
  {
    title: 'سریال',
    width: '*',
  },
].reverse();

export const DeviceTable = (props: any) => {
  const equipments =
    props?.map((x: any) => {
      return [
        new Cell(Text(`${x.index}`).fontSize(FONT_SIZE).bold().end).end,
        new Cell(
          Text(truncate(`${x?.fanni || ''}`, 9))
            .font('iransans')
            .fontSize(FONT_SIZE + 1).end
        ).end,
        new Cell(
          Text(truncate(`${x?.category?.name || ''}`, 23))
            .font('iransans')
            .fontSize(FONT_SIZE).end
        ).end,
        new Cell(
          Text(truncate(`${x?.company?.name || ''}`, 13))
            .font('iransans')
            .fontSize(FONT_SIZE - 1).end
        ).end,
        new Cell(
          Text(truncate(`${x?.model || ''}`, 20))
            .fontSize(FONT_SIZE)
            .font('iransans').end
        ).end,
        new Cell(
          Text(`${x.amval !== 0 ? x?.amval || '' : ''}`)
            .fontSize(FONT_SIZE + 1)
            .font('iransans').end
        ).end,
        new Cell(
          Text(`${x.count !== 1 ? x?.count || '' : ''}`)
            .fontSize(FONT_SIZE)
            .font('iransans').end
        ).end,
        new Cell(
          Text(truncate(`${x?.serial || ''}`, 20))
            .fontSize(FONT_SIZE)
            .font('iransans')
            .bold().end
        ).end,
      ]?.reverse();
    }) || [];

  return new Table([
    header.map(
      (x) =>
        new Cell(Text(x.title).fontSize(6).bold().end).fillColor('#bdbdbd').end
    ),
    ...equipments,
  ])
    .widths(header.map(({ width }: any) => width))
    .dontBreakRows(true)
    .heights(3)
    .layout({
      paddingTop: (i, node) => 1,
      paddingBottom: (i, node) => 1,
      paddingLeft: (i, node) => 0,
      paddingRight: (i, node) => 0,
    }).end;
};
