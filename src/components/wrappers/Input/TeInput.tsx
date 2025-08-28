import { InputProps } from 'rc-input';
import React, { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { LTRInput, PasswordInput, RTLInput } from '../../../global';
import { FLEX_RCB } from '../../../global';
import * as Global from '../../../global';
import { MdFormatAlignLeft, MdFormatAlignRight } from 'react-icons/md';

export interface ITeInputProps {
  label?: string;
  required?: boolean;
  ltr?: boolean;
  flat?: boolean;
  toggleDir?: boolean;
}

const TeInput: React.FC<ITeInputProps & InputProps> = ({
  label,
  required,
  ltr: _ltr = false,
  flat = false,
  toggleDir = false,
  ...props
}) => {
  const isPassword = useMemo(() => props?.type === 'password', [props]);
  const [type, setType] = useState<string>(props?.type || 'text');
  const [ltr, setLtr] = useState(_ltr);

  useEffect(() => setLtr(_ltr), [_ltr]);

  return !isPassword ? (
    <Container>
      {ltr ? (
        <LTRInput {...props} type={type} />
      ) : (
        <RTLInput {...props} type={type} />
      )}

      {toggleDir && (
        <ToggleBtn onClick={() => setLtr(!ltr)}>
          {ltr ? (
            <MdFormatAlignLeft size={18} />
          ) : (
            <MdFormatAlignRight size={18} />
          )}
        </ToggleBtn>
      )}
    </Container>
  ) : (
    <InputWrapper flat={flat}>
      <PasswordInput {...props} type={type} />
    </InputWrapper>
  );
};

const Container = styled.div`
  ${Global.FLEX_RCB};
  gap: 0.25rem;
  width: 100%;

  input {
    flex: 1;
    width: 100%;
  }
`;

const ToggleBtn = styled.button`
  width: 34px;
  height: 34px;
  background-color: transparent;
  border-radius: 0.35rem;
  ${Global.FLEX_CCC};
  cursor: pointer;
  padding: 0.25rem;
  background-color: var(--input-bg-color) !important;
  color: var(--text-color);
  border: 2px solid var(--border-tint-color) !important;
`;

const InputWrapper = styled.div<any>`
  ${FLEX_RCB};
  gap: 0.5rem;
  width: 100%;
  border-radius: 0.25rem;
  background-color: var(--input-bg-color);

  .ant-input,
  .ant-picker,
  .ant-select-selector {
    height: var(--input-height) !important;
    background-color: var(--input-bg-color) !important;
    border: 1px solid var(--input-border-color) !important;
    border-radius: 0.25rem !important;
  }

  .ant-select-selection-item {
    height: var(--input-height) !important;
    background-color: var(--input-bg-color);
    line-height: var(--input-height) !important;
  }

  .ant-select-selector {
    padding-left: 1.5rem !important;
    background-color: var(--input-bg-color);
  }

  .ant-select-selection-search input {
    height: var(--input-height) !important;
    background-color: var(--input-bg-color);
  }

  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
  }

  .ant-input-password {
    border-radius: 0.25rem;
    width: 100% !important;
    background-color: var(--input-bg-color);
  }

  .ant-input-password input {
    direction: ltr !important;
    text-align: left !important;
    background-color: var(--input-bg-color);
  }
`;
export default TeInput;
