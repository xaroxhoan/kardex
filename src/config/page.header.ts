import { Cell, Stack, Table, Txt, Img } from 'pdfmake-wrapper';
import { Text } from './printer';

export const PrintPageHeader = async (props: any) => {
  const { uniqueNumber, program, _fromDate, _toDate, producer } = props || {};
  const src =
    'data:image/jpeg;base64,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';

  const img = await new Img(src).fit([35, 30]).build();
  return new Table([
    [
      new Cell(Text('').end).colSpan(4).end,
      {},
      {},
      {},
      new Cell(Text('آفیش تجهیزات').fontSize(12).bold().end).colSpan(3).end,
      {},
      {},
      {},
      {},
      new Cell(img).colSpan(2).rowSpan(2).alignment('left').end,
      {},
    ],
    [
      {},
      {},
      {},
      new Cell(
        Text('واحد پشتیبانی فنی و فناوری اطلاعات').fontSize(7).bold().end
      ).colSpan(5).end,
      {},
      {},
      {},
      {},
      {},
      {},
      {},
    ],
    [
      new Cell(
        Text(`${uniqueNumber}`)
          .font('iransans')
          .alignment('right')
          .fontSize(7)
          .bold().end
      ).colSpan(2).end,
      {},
      new Cell(Text('شماره آفیش').alignment('left').fontSize(7).end).colSpan(2)
        .end,
      {},
      {},
      {},
      {},
      {},
      new Cell(
        Text('صداوسیمای مرکز آبادان')
          .fontSize(6)
          .bold()
          .alignment('center')
          .lineHeight(0.6).end
      ).colSpan(3).end,
      {},
      {},
    ],
    [
      new Cell(
        Text(`${_fromDate}`)
          .font('iransans')
          .lineHeight(0.75)
          .fontSize(7)
          .alignment('right')
          .bold().end
      ).colSpan(2).end,
      {},
      new Cell(
        Text('شروع آفیش').alignment('left').lineHeight(0.75).fontSize(7).end
      ).colSpan(2).end,
      {},
      new Cell(Text('').end).colSpan(3).lineHeight(0.75).end,
      {},
      {},
      {},
      {},
      {},
      {},
    ],
    [
      new Cell(
        Text(`${_toDate}`)
          .alignment('right')
          .font('iransans')
          .fontSize(7)
          .bold().end
      ).colSpan(2).end,
      {},
      new Cell(Text('پایان آفیش').fontSize(7).alignment('left').end).colSpan(2)
        .end,
      {},
      new Cell(Text('').end).colSpan(3).end,
      {},
      {},
      new Cell(
        Text('حراست محترم مرکز آبادان')
          .alignment('right')
          .fontSize(8)
          .lineHeight(0.75)
          .bold().end
      )
        .colSpan(4)
        .lineHeight(0.75).end,
      {},
      {},
      {},
    ],
    [
      new Cell(
        new Txt(
          [
            Text('خروج اقلام ذیل برنامه ')
              .alignment('right')
              .fontSize(7)
              .width(400).end,
            Text(`${program?.name || ''}`)
              .fontSize(7)
              .alignment('right')
              .bold().end,
            Text('به تهیه کنندگی').fontSize(7).alignment('right').end,
            Text(`${producer?.fullName || ''}`)
              .fontSize(7)
              .alignment('right')
              .bold().end,
            Text('توسط افراد نامبرده بلامانع است.')
              .alignment('right')
              .fontSize(7).end,
          ].reverse()
        )
          .alignment('right')
          .fontSize(7).end
      )
        .colSpan(11)
        .alignment('right').end,
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
    ],
    [
      new Cell(Text('').end).colSpan(9).end,
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
    ],
  ])
    .layout('noBorders')
    .lineHeight(0.85)
    .widths(['*', '*', '*', '*', '*', '*', '*', '*', '*', '*', '*']).end;
};
