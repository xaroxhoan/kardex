import { Select } from 'antd';
import * as Global from '../../global';
import styled from 'styled-components';

export const Container = styled.div`
  ${Global.FLEX_RCB};
  height: calc(100vh - 5rem);
`;

export const Wrpper = styled.div`
  flex: 2;
`;

export const FormWrapper = styled(Wrpper)``;

export const ListWrapper = styled(Wrpper)`
  height: 100%;
  flex: 3;
  border-left: 1px solid var(--cart-border-color);
`;

export const FilterWrpper = styled.div`
  ${Global.FLEX_RCS};
  padding: 0 1rem;
  gap: 1rem;
  width: 100%;
  border-bottom: 1px solid var(--cart-border-color);
`;

export const CuSelect = styled(Select)`
  min-width: 10rem;
`;
