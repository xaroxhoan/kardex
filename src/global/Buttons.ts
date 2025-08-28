import styled from 'styled-components';
import { FLEX_CCC, FLEX_RCC } from './Mixins';

export const Button = styled.button.attrs({
  role: 'button',
})`
  ${FLEX_RCC};
  height: 2.5rem;
  padding: 0 0.5rem;
  cursor: pointer;
  outline: none;
  border-radius: 0.4rem;
`;
Button.displayName = 'Buttons';

export const PrimaryButton = styled(Button)`
  color: var(--text-color);
  background-color: var(--primary-color);
`;

export const IconButton = styled(Button)`
  height: 2rem;
  width: 2rem;
  aspect-ratio: 1;
  color: var(--primary-color);
  background-color: transparent;
  border: none;
`;

export const IconBtnEdit = styled(Button)`
  ${FLEX_CCC}
  height: 2rem;
  width: 2rem;
  aspect-ratio: 1;
  color: var(--primary-color);
  background-color: transparent;
  border: 2px solid var(--primary-color);
  border-radius: 100%;
  font-size: 1rem;

  &:hover {
    background-color: var(--primary-color-tint);
  }
`;

export const IconBtnDelete = styled(Button)`
  height: 2rem;
  width: 2rem;
  aspect-ratio: 1;
  color: #f44336;
  background-color: transparent;
  border: none;
`;

const ModalBtn = styled(Button)`
  height: 2rem;
  border-radius: 0.25rem;
  background-color: transparent;
`;

export const ConfirmButton = styled(ModalBtn)`
  border: 1px solid var(--success-color);
  color: var(--success-color);

  &:hover {
    background-color: var(--success-color-tint);
  }
`;

export const CancelButton = styled(ModalBtn)`
  border: 1px solid var(--danger-color);
  color: var(--danger-color);

  &:hover {
    background-color: var(--danger-color-tint);
  }
`;
