import styled from 'styled-components';
import * as Global from '../global';
import { useApiCallContext } from '../contexts/ApiCallProvider';
import {
  VscChromeClose,
  VscChromeMaximize,
  VscChromeMinimize,
  VscChromeRestore,
} from 'react-icons/vsc';
import { useDispatch, useSelector } from 'react-redux';
import { IStore } from '../store/store';
import { useEffect } from 'react';
import { setMaxmizeState, initAppState } from '../store/app';
import { getSignleConfig } from '../service';

const TitleBar: React.FC<any> = (props) => {
  const { ipcRenderer } = useApiCallContext();
  const { sendMessage, on } = ipcRenderer;
  const isMax = useSelector((x: IStore) => x.app.maxmize) || false;
  const dispatch = useDispatch();

  const close = () => sendMessage('close', []);

  const min = () => sendMessage('min', []);

  const max = () => sendMessage('max', []);

  useEffect(() => {
    on('maxState', (state: any) => {
      dispatch(setMaxmizeState(state));
    });

    ipcRenderer.on('current-display', (props: any) => {});

    // ipcRenderer.on('init-app-state', (info: any) => {
    //   console.log({ info });
    //   dispatch(initAppState(info));
    // });
    loadConfig();
  }, []);

  const loadConfig = async () => {
    const { id, manager, height, width, theme } = await getSignleConfig();
    dispatch(
      initAppState({
        id,
        manager: { id: manager?.id, fullName: manager?.fullName },
        height,
        width,
        theme,
      } as any)
    );
  };

  return (
    <Container>
      <Title>{'نرم افزار تجهیزات واحد پشتیبانی فنی (نسخه آزمایشی)'}</Title>

      <DragHandler />

      <Btn onClick={min}>
        <VscChromeMinimize size={16} />
      </Btn>

      <Btn onClick={max}>
        {!isMax ? (
          <VscChromeMaximize size={16} />
        ) : (
          <VscChromeRestore size={16} />
        )}
      </Btn>

      <CloseBtn onClick={close}>
        <VscChromeClose size={16} />
      </CloseBtn>
    </Container>
  );
};
const Container = styled.div`
  ${Global.FLEX_RCB};
  user-select: none;
  direction: ltr !important;
  height: 2rem;
  z-index: 1500;
  width: 100%;
  position: relative;
`;

const Title = styled.div`
  ${Global.FLEX_CCC};
  position: absolute;
  right: 50%;
  transform: translateX(50%);
  -webkit-app-region: drag;
  font-size: 0.8rem;
  color: var(--text-color);
  font-weight: 500;
`;

const DragHandler = styled.div`
  height: 2rem;
  width: 100%;
  flex: 1;
  -webkit-app-region: drag;
`;

const Btn = styled.button`
  ${Global.FLEX_CCC};
  height: 2rem;
  width: 3rem;
  color: var(--text-color);
  border: none;
  outline: none;
  background-color: transparent;

  &:hover {
    background-color: var(--bkg-color-tint);
  }
`;

const CloseBtn = styled(Btn)`
  &:hover {
    background-color: #f44336;
    color: white;
  }
`;
export default TitleBar;
