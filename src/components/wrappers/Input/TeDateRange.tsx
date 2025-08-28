import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import {
  DatePicker as JalaliDatePicker,
  JalaliLocaleListener,
} from 'antd-jalali';
import { ConfigProvider } from 'antd';
import locale from 'antd/lib/locale/fa_IR';
import 'dayjs/locale/fa';
import * as Global from '../../../global';
import { IoCalendarOutline } from 'react-icons/io5';

export interface ITeDateRangePicker {
  onChange?: (props?: any) => void;
  value?: Array<any>;
}

const TeDateRangePicker: React.FC<ITeDateRangePicker> = ({
  onChange,
  value,
}) => {
  const [date, setDate] = useState<any>(value);

  const handleDateChange = (e: any) => {
    setDate(e);
  };

  useEffect(() => {
    if (date) {
      onChange && onChange({ fromDate: date[0], toDate: date[1] });
    }
  }, [date]);

  return (
    <ConfigProvider locale={locale} direction="rtl">
      <JalaliLocaleListener />
      <DatePicker
        value={date}
        onChange={handleDateChange}
        suffixIcon={
          <DateIconWrapper>
            <SuffixIcon />
          </DateIconWrapper>
        }
      />
    </ConfigProvider>
  );
};
const DatePicker = styled(JalaliDatePicker.RangePicker).attrs({
  placeholder: '',
  separtor: '',
})`
  width: 100%;

  .ant-picker {
    background: transparent !important;
    color: var(--text-color);

    &:focus {
      border: 2px solid var(--primary-color) !important;
      background-color: var(--bkg-color-tint);
    }

    &:hover {
      background-color: var(--bkg-color-tint);
    }

    &:focus-within {
      border: 2px solid var(--primary-color) !important;
      background-color: var(--bkg-color-tint);
    }
  }

  .ant-picker-range {
  }
`;

const DateIconWrapper = styled.div`
  ${Global.FLEX_CCC};
  height: 1.5rem;
  width: 1.5rem;
`;

const SuffixIcon = styled(IoCalendarOutline).attrs({
  size: 16,
})`
  transform: translateX(-5px);
`;
export default TeDateRangePicker;
