import React, { useMemo, useState } from 'react';
import { Dict } from '../../../contants';
import { CancelButton, ConfirmButton } from '../../../global';
import { ActionBar } from '../../../global';
import styled from 'styled-components';
import ModalWrapper from './ModalWrapper';
import { Button as AntBtn } from 'antd';

export interface IConfirmModalProps {
  children: any;
  message?: string;
  title?: string;
  onConfirm: () => void;
}

const ConfirmModal: React.FC<IConfirmModalProps> = ({
  children,
  onConfirm,
  message = Dict.REMOVE_CONFIRM_MSG,
  title = Dict.REMOVE_TITLE,
}) => {
  const [info, setInfo] = useState({
    open: false,
    title,
  });

  const open = () => setInfo({ ...info, open: true });

  const hide = () => setInfo({ ...info, open: false });

  const Button = useMemo(() => {
    return React.cloneElement(children, {
      onClick: open,
    });
  }, []);

  const handleOnConfirm = () => {
    hide();
    onConfirm && onConfirm();
  };

  return (
    <>
      {Button}
      <ModalWrapper {...info} onCancel={hide}>
        <Message>{message}</Message>
        <ActionBar>
          <AntBtn type="primary" onClick={handleOnConfirm}>
            {Dict?.SURE}
          </AntBtn>
        </ActionBar>
      </ModalWrapper>
    </>
  );
};

const Message = styled.div`
  padding: 1rem;
  color: var(--text-color);
`;

export default ConfirmModal;
