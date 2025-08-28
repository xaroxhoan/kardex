import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import {
  DatePicker as JalaliDatePicker,
  JalaliLocaleListener,
} from 'antd-jalali';
import { ConfigProvider, DatePickerProps } from 'antd';
import locale from 'antd/locale/fa_IR';
import * as Global from '../../../global';
import { IoCalendarOutline } from 'react-icons/io5';
import jalaliDay from 'jalali-plugin-dayjs';
import dayjs from 'dayjs';
import fa from './fa';

dayjs.extend(jalaliDay);
dayjs.locale('fa', fa);

export interface ITeDatePicker {
  onChange?: (props?: any) => void;
  value?: any;
}

const TeDatePicker: React.FC<ITeDatePicker & DatePickerProps> = ({
  onChange,
  value,
  ...props
}) => {
  const [date, setDate] = useState<any>(value);
  const initRef = useRef(true);

  const handleDateChange = (e: any) => {
    setDate(e);
  };

  useEffect(() => {
    if (date) {
      onChange && onChange(date);
    }
  }, [date]);

  useEffect(() => {
    if (initRef.current) {
      initRef.current = false;
    } else {
      setDate(value);
    }
  }, [value]);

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
        {...props}
      />
    </ConfigProvider>
  );
};
const DatePicker = styled(JalaliDatePicker).attrs({
  placeholder: '',
  separtor: '',
})`
  width: 100%;
`;

const DateIconWrapper = styled.div`
  ${Global.FLEX_CCC};
  width: 2rem;
`;

const SuffixIcon = styled(IoCalendarOutline).attrs({
  size: 16,
})`
  transform: translateX(-5px);
`;
export default TeDatePicker;
