import * as Global from '../../global';
import styled from 'styled-components';

export const WidgetTitle = styled.div`
  ${Global.FLEX_RCS};
  height: 3rem;
  font-weight: 600;
  color: var(--text-color-tint);
`;

export const WdigetGrid = styled.div<any>`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
  direction: ${(props) => props?.dir || 'ltr'};

  #info {
    flex: 1;
    margin: 1rem 0;
  }
`;

export const WidgetContainer = styled.div`
  border: 2px solid #eee;
  border-radius: 1rem;
  padding: 0 1rem;
  background-color: #f5f5f5;
`;
