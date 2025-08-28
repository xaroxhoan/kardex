import { Modal } from 'antd';
import { useEffect, useState } from 'react';
import { IoCloseOutline } from 'react-icons/io5';
import styled from 'styled-components';

const ModalWrapper: React.FC<any> = ({ children, ...props }) => {
  const [info, setInfo] = useState({});

  useEffect(() => {
    setInfo({
      centered: true,
      maskClosable: false,
      footer: null,
      destroyOnClose: true,
      closeIcon: <IoCloseOutline />,
    });
  }, []);

  return (
    <Container>
      <Wrapper {...info} {...props}>
        {children}
      </Wrapper>
    </Container>
  );
};

const Container = styled.div``;

const Wrapper = styled(Modal)``;

export default ModalWrapper;
