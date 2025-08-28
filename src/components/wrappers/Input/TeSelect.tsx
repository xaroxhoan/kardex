import { Select, SelectProps } from 'antd';
import ConfigProvider, { ConfigContext } from 'antd/lib/config-provider';
import { OptionProps } from 'antd/lib/select';
import { valueType } from 'antd/lib/statistic/utils';
import React from 'react';
import {
  IoChevronDown,
  IoChevronDownOutline,
  IoCloseCircle,
  IoCloseCircleOutline,
} from 'react-icons/io5';
import styled from 'styled-components';
import { FLEX_CCC } from '../../../global';

export interface IArInputProps {
  label?: string;
  required?: boolean;
}

interface ISelectNodes {
  Option: React.ElementType<OptionProps>;
}

const TeSelect: React.FC<any> & ISelectNodes = ({
  label,
  required,
  ...props
}) => {
  return (
    <ConfigProvider direction="rtl">
      <_Select
        {...props}
        suffixIcon={
          <SelectIconWrapper>
            <ArrowIcon />
          </SelectIconWrapper>
        }
        removeIcon={
          <SelectIconWrapper>
            <RemoveIcon />
          </SelectIconWrapper>
        }
        clearIcon={
          <SelectIconWrapper>
            <ClearIcon />
          </SelectIconWrapper>
        }
      />
    </ConfigProvider>
  );
};

TeSelect.Option = Select.Option;

const SelectIconWrapper = styled.div`
  ${FLEX_CCC};
  width: 2rem;
`;

const ArrowIcon = styled(IoChevronDownOutline).attrs({
  size: 16,
})`
  transform: translateX(-10px);
`;

const RemoveIcon = styled(IoCloseCircle).attrs({
  size: 16,
})`
  transform: translateX(-5px);
`;

const ClearIcon = styled(IoCloseCircleOutline).attrs({
  size: 16,
})`
  transform: translateX(-5px);
`;

export const _Select = styled(Select).attrs({
  suffixIcon: IoChevronDown({
    size: 12,
    style: { color: 'var(--text-color-tint)' },
  }),
})`
  min-width: 10rem;
  width: 100%;
  border-radius: 0.35rem;
  color: var(--text-color);
  background-color: var(--input-bg-color);
  border-radius: 0.35rem;
  color: var(--text-color);
  border: 2px solid var(--border-tint-color) !important;

  &:focus {
    border: 2px solid var(--primary-color) !important;
    background-color: var(--bkg-color-tint);
  }

  &:focus-within {
    border: 2px solid var(--primary-color) !important;
    background-color: var(--bkg-color-tint);
  }
`;
export default TeSelect;
