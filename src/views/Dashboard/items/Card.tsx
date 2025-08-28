import React from 'react';
import styled from 'styled-components';
import * as Global from '../../../global';

const Card: React.FC<any> = ({ color, title, number }) => {
  return (
    <Container color={color}>
      <div className="title">{title}</div>
      <div className="number">{`${number}`}</div>

      <VeryBigWave />

      <VeryBigWave2 />

      <BigWave />

      <SmallWave />
    </Container>
  );
};
const Container = styled.div<any>`
  height: 3rem;
  border-radius: 0.5rem;
  background-color: ${({ color }) => `${color}d0` || '#e65100'};
  border: 2px solid ${({ color }) => color || '#e65100'};
  width: 100%;
  color: white;
  padding: 0 0.5rem;
  ${Global.FLEX_RCB};
  position: relative;
  overflow: hidden;

  .title {
    font-size: 0.8rem;
    font-weight: 500;
  }

  .number {
    font-size: 1.1rem;
    font-weight: 500;
    font-family: IRANSans;
  }
`;

const Wave = styled.div`
  position: absolute;
  border: 2px solid #ffffff50;
  border-radius: 100%;
  aspect-ratio: 1;
`;

const VeryBigWave = styled(Wave)`
  height: 8rem;
  right: -3rem;
`;

const VeryBigWave2 = styled(Wave)`
  height: 8rem;
  right: -5rem;
`;

const BigWave = styled(Wave)`
  height: 6rem;
  top: -3rem;
  left: -3rem;
`;

const SmallWave = styled(Wave)`
  height: 4rem;
  top: -2rem;
  left: -2rem;
`;

export default Card;
