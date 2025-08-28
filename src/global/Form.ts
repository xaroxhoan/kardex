import { Input, Select } from 'antd';
import styled from 'styled-components';
import { FLEX_RCE } from './Mixins';
import { IoChevronDown } from 'react-icons/io5';

export const MerchSelect = styled(Select)`
  width: 100%;
`;

export const PasswordInput = styled(Input.Password)`
  width: 100% !important;
  direction: ltr;
  text-align: left;

  &::placeholder {
    text-align: right;
  }

  background-color: var(--input--background-color);
  border-radius: 0.35rem;
  color: var(--text-color);
  border: 1px solid transparent !important;

  &:focus {
    border: 1px solid var(--primary-color) !important;
    background-color: var(--input--background-color);
  }

  &:hover {
    background-color: var(--bkg-color-tint);
  }
`;

export const RTLInput = styled(Input).attrs({
  bordered: false,
})`
  background-color: var(--input--background-color);
  border-radius: 0.35rem;
  color: var(--text-color);
  border: 2px solid var(--border-tint-color) !important;

  &:focus {
    border: 2px solid var(--primary-color) !important;
    background-color: var(--input--background-color);
  }
`;

export const LTRInput = styled(RTLInput)`
  direction: ltr;
  text-align: left;
`;

export const BlockTitle = styled.div`
  font-weight: 600;
  margin-bottom: 1rem;
`;

export const FieldBlock = styled.div`
  padding: 0;
`;

export const FieldTitle = styled.div<any>`
  font-weight: 600;
  font-size: 0.75rem;
  margin-bottom: 0.25rem;
  color: #757575;

  ${({ $required }) =>
    $required &&
    `&::after {
      content: ' *';
      color: #f44336;
    }`};
`;

export const ActionBar = styled.div`
  ${FLEX_RCE};
  gap: 0.25rem;
  padding: 0 1rem;
`;
