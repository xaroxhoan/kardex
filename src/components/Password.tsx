import { useState } from 'react';
import { IoEyeOffOutline, IoEyeOutline } from 'react-icons/io5';
import styled from 'styled-components';
import * as Global from '../global';

const Password: React.FC<any> = ({ value = '', onChange }) => {
  const [show, setShow] = useState<boolean>(false);
  const [state, setState] = useState<string>(value);

  const handleChange = (e: any) => {
    const _value = e?.target?.value;
    setState(_value);
    onChange && onChange(_value);
  };

  return (
    <PasswordContainer>
      <div
        className="eye-btn"
        onClick={() => setShow((curr: boolean) => !curr)}
        role="button">
        {show ? <IoEyeOffOutline size={18} /> : <IoEyeOutline size={18} />}
      </div>

      <input
        value={state}
        type={show ? 'text' : 'password'}
        title="password"
        onChange={handleChange}
      />
    </PasswordContainer>
  );
};

const PasswordTilteContainer = styled.div`
  ${Global.FLEX_RCS};
  gap: 0.25rem;

  .sub {
    font-size: 0.75rem;
  }
`;

const PasswordContainer = styled.div`
  ${Global.FLEX_RCE};
  gap: 0.5rem;
  border-radius: 0.25rem;
  background-color: var(--input-bg-color);
  border: 2px solid transparent !important;

  input {
    height: 1.5rem;
    width: 100%;
    padding: 0 0.5rem;
    direction: ltr;
    border: none;
    outline: none;
    background-color: transparent;
  }

  .eye-btn {
    ${Global.FLEX_CCC};
    height: 2rem;
    aspect-ratio: 1;
    background-color: transparent;
    border: none;
    outline: none;
    cursor: pointer;
  }

  &:focus-within {
    border: 2px solid var(--primary-color) !important;
    background-color: var(--bkg-color-tint);
  }
`;
export default Password;
