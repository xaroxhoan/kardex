import { PdfMakeWrapper, Txt } from 'pdfmake-wrapper';
import * as font from '../assets/pdf';

PdfMakeWrapper.setFonts(font, {
  iransans: {
    normal: 'iransans_normal.ttf',
    bold: 'iransans_bold.ttf',
    italics: 'iransans_normal.ttf',
    bolditalics: 'iransans_bold.ttf',
  },
  nazanin: {
    normal: 'bnazanin.ttf',
    bold: 'bnazanin_bold.ttf',
    italics: 'bnazanin.ttf',
    bolditalics: 'bnazanin_bold.ttf',
  },
  titr: {
    normal: 'titr.ttf',
    bold: 'titr_bold.ttf',
    italics: 'titr.ttf',
    bolditalics: 'titr_bold.ttf',
  },
  vazir: {
    normal: 'vazir_normal.ttf',
    bold: 'vazir_bold.ttf',
    italics: 'vazir_normal.ttf',
    bolditalics: 'vazir_bold.ttf',
  },
});

PdfMakeWrapper.useFont('vazir');

export const pdf = (): PdfMakeWrapper => new PdfMakeWrapper();

export const Text = (value: string): Txt =>
  new Txt(value?.split(' ')?.reverse()?.join(' ') || '')
    .font('vazir')
    .fontSize(9)
    .alignment('center');
