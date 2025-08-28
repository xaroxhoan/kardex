import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Navigate } from 'react-router-dom';
import { Routes } from './routes';
import * as Styles from './AppStyles';
import TitleBar from './components/TitleBar';
import ApiCallProvider from './contexts/ApiCallProvider';
import { Provider, useSelector } from 'react-redux';
import { store } from './store/store';
import styled from 'styled-components';
import { ConfigProvider } from 'antd';
import FaIR from 'antd/locale/fa_IR';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import { useTheme } from './hook/useTheme';

const root = createRoot(document.getElementById('root'));

root.render(
  <ApiCallProvider>
    <Provider store={store}>
      <HashRouter>
        <ConfigProvider locale={FaIR}>
          <App />
          <ToastContainer />
        </ConfigProvider>
      </HashRouter>
    </Provider>
  </ApiCallProvider>
);

function App() {
  useTheme();

  const TitleWrapper = styled(TitleBar)`
    position: absolute;
    top: 0;
    width: 100%;
    left: 0;
  `;
  return (
    <Styles.Container>
      <TitleWrapper />

      <Styles.ContentContainer>
        <Routes />
      </Styles.ContentContainer>
    </Styles.Container>
  );
}
