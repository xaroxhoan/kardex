import * as Global from '../global';
import { IoCopyOutline, IoCloseOutline } from 'react-icons/io5';
import { Dict } from '../contants';
import { Tooltip } from 'antd';
import styled from 'styled-components';

const CancelBtn: React.FC<any> = (porps) => {
  return (
    <Tooltip title={Dict.CANCEL}>
      <Btn {...porps}>
        <IoCloseOutline size={16} />
      </Btn>
    </Tooltip>
  );
};

const Btn = styled(Global.IconBtnEdit)`
  color: var(--danger-color);
  background-color: transparent;
  border: 2px solid var(--danger-color);

  &:hover {
    background-color: var(--danger-color-tint);
  }
`;
export default CancelBtn;
