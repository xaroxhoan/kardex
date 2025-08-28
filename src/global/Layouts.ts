import styled from 'styled-components';
import { FLEX_CCC, FLEX_RCB, FLEX_RCC, FLEX_RCE, FLEX_RCS } from './Mixins';
import { IoChevronBack } from 'react-icons/io5';

export const MainContainer = styled.div`
  width: 100%;
`;

export const Spacer = styled.div`
  flex: 1;
`;

export const BreadCrumbTitle = styled.div`
  font-size: 0.8rem;
  font-weight: 600;
`;

export const SpinContainer = styled.div`
  ${FLEX_CCC};
  height: calc(100vh - 6rem);
  width: 100%;
`;

export const SpaceStyled = styled.div<any>`
  margin-top: ${(props) => (props.vertical ? props.vertical : props.top)}px;
  margin-bottom: ${(props) =>
    props.vertical ? props.vertical : props.bottom}px;
  margin-right: ${(props) =>
    props.horizontal ? props.horizontal : props.right}px;
  margin-left: ${(props) =>
    props.horizontal ? props.horizontal : props.left}px;
`;

export const TextAlign = styled.div`
  text-align: center;
`;

export const TextAlignStyled = styled.div<any>`
  text-align: ${(props) => props.align};
`;

export const CenterStyled = styled.div`
  justify-content: center;
  display: flex;
  align-content: center;
  width: 100%;
  flex-direction: column;
  justify-items: center;
  align-items: center;
`;

export const Grid = styled.div`
  display: grid;
  gap: 0.5rem;
`;

export const BreadCrumbSeparator = styled(IoChevronBack).attrs({ size: 16 })`
  height: 1.5rem;
  ${FLEX_CCC};
`;

export const HeaderBar = styled.div`
  ${FLEX_RCB};
  gap: 1rem;
  height: 3rem;
`;

export const HeaderBarSection = styled.div`
  flex: 1;
`;

export const HBStart = styled(HeaderBarSection)`
  ${FLEX_RCS}
`;

export const HBCenter = styled(HeaderBarSection)`
  ${FLEX_RCC}
  flex: 2;
`;

export const HBEnd = styled(HeaderBarSection)`
  ${FLEX_RCE};
  gap: 0.5rem;
`;
