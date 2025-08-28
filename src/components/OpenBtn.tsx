import styled from 'styled-components';
import * as Global from '../global';
import { Tooltip } from 'antd';
import { IoMdOpen } from 'react-icons/io';

const OpenBtn: React.FC<any> = (props) => {
  const title = 'پیشنمایش';
  return (
    <Tooltip title={title}>
      <Btn {...props}>
        <IoMdOpen size={16} />
      </Btn>
    </Tooltip>
  );
};
const Btn = styled(Global.Button)`
  ${Global.FLEX_CCC};
  gap: 0.25rem;
  height: 2rem;
  aspect-ratio: 1;
  border: 2px solid var(--success-color);
  color: var(--success-color);
  border-radius: 1rem;
  background-color: transparent;
  padding: 0;

  &:hover {
    background-color: var(--success-color-tint);
  }
`;
export default OpenBtn;
