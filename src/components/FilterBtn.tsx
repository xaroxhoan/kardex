import { Tooltip } from 'antd';
import styled from 'styled-components';
import * as Global from '../global';
import { TbFilter } from 'react-icons/tb';
import { Dict } from '../contants';

const FilterBtn: React.FC<any> = ({ dirty, ...props }) => {
  return (
    <Tooltip title={Dict.FILTER}>
      <Btn {...props}>
        <FilterIcon />

        {dirty && <DirtyBadge />}
      </Btn>
    </Tooltip>
  );
};
const Btn = styled(Global.IconButton)`
  ${Global.FLEX_RCC};
  height: 2rem;
  width: 2rem;
  border: 2px solid var(--text-color);
  color: var(--text-color);
  border-radius: 100%;
  background-color: transparent;
  position: relative;
  font-size: 3.5rem !important;
  padding: 0.25rem;
`;

const FilterIcon = styled(TbFilter).attrs({ size: 24 })`
  font-size: 1.5rem;
`;

const DirtyBadge = styled.div`
  display: inline-block;
  height: 0.5rem;
  width: 0.5rem;
  position: absolute;
  top: 0rem;
  right: 0rem;
  border-radius: 100%;
  background-color: var(--danger-color);
`;
export default FilterBtn;
