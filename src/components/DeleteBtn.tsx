import * as Global from '../global';
import { IoTrashOutline } from 'react-icons/io5';
import styled from 'styled-components';
import { Dict } from '../contants';
import { Tooltip } from 'antd';

const DeleteBtn: React.FC<any> = (props) => {
  return (
    <Tooltip title={Dict.DELETE}>
      <FabBtn {...props}>
        <IoTrashOutline />
      </FabBtn>
    </Tooltip>
  );
};
const FabBtn = styled(Global.Button)`
  ${Global.FLEX_CCC};
  height: 2rem;
  aspect-ratio: 1;
  border-radius: 100%;
  color: var(--danger-color);
  border: none;
  font-size: 1rem;
  border: 2px solid var(--danger-color);
  background-color: transparent;

  &:hover {
    background-color: var(--danger-color-tint);
  }
`;
export default DeleteBtn;
