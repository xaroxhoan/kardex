import styled from 'styled-components';

export const Container = styled.div`
  height: 100vh;
  width: 100%;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  flex-direction: column;
  background-color: var(--bkg-color);
  position: relative;
  overflow: hidden;
  min-width: 400px;
  max-width: 1920px;
`;

export const ContentContainer = styled.div`
  flex: 1;
  width: 100%;
  height: calc(100% - 2rem);
`;
