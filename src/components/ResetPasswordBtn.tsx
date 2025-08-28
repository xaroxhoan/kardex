import { Tooltip } from 'antd';
import { Dict } from '../contants';
import * as Global from '../global';
import styled from 'styled-components';
import { MdOutlineLockReset } from 'react-icons/md';
import { PiPasswordThin } from 'react-icons/pi';

const ResetPasswordBtn: React.FC<any> = (props) => {
  return (
    <Tooltip title={Dict.RESET_PASSWORD}>
      <Btn {...props}>
        <PiPasswordThin size={18} />
      </Btn>
    </Tooltip>
  );
};

const Btn = styled(Global.Button)`
  ${Global.FLEX_RCC};
  gap: 0.25rem;
  height: 2rem;
  aspect-ratio: 1;
  border: 2px solid var(--text-color);
  color: var(--text-color);
  border-radius: 1rem;
  background-color: transparent;
  padding: 0.25rem;
`;
export default ResetPasswordBtn;
