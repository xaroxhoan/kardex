import { Tooltip } from 'antd';
import styled from 'styled-components';
import * as Global from '../global';
import { Dict } from '../contants';
import { MdOutlineRotateRight } from 'react-icons/md';

const DeliverBtn: React.FC<any> = ({ children, ...props }) => {
  return (
    <Tooltip>
      <Btn {...props}>
        {children || Dict.DELIVER}
        <MdOutlineRotateRight size={16} />
      </Btn>
    </Tooltip>
  );
};
const Btn = styled(Global.Button)`
  ${Global.FLEX_RCC};
  gap: 0.25rem;
  height: 2rem;
  border: 2px solid var(--text-color);
  color: var(--text-color);
  border-radius: 1rem;
  background-color: transparent;
`;
export default DeliverBtn;
