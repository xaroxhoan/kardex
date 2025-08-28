import styled from 'styled-components';

export const FixedContainer = styled.div`
  height: 3rem;
  border-bottom: 1px solid var(--cart-border-color);
`;

export const ScrollableContainer = styled.div`
  height: calc(100vh - 9rem);
  overflow: auto;

  &::-webkit-scrollbar {
    width: 0.625rem;
  }

  &::-webkit-scrollbar-track {
    background: var(--bkg-color);
  }

  &::-webkit-scrollbar-thumb {
    background-color: #ddd;
    border-radius: 0 1rem 1rem 0;
    cursor: pointer;
  }
`;
