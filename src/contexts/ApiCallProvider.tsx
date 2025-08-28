import React, { ReactNode, useContext } from 'react';

export interface IApiCallProviderProps {
  children?: ReactNode;
}

export interface IApiCallModel {
  ipcRenderer: any;
  store: any;
}

const ApiCallContext = React.createContext<IApiCallModel>(window.electron);

export const useApiCallContext = (): IApiCallModel => {
  const context = useContext(ApiCallContext);
  return context;
};

const ApiCallProvider: React.FC<IApiCallProviderProps> = ({ children }) => {
  const value = window.electron;

  return (
    <ApiCallContext.Provider value={value}>{children}</ApiCallContext.Provider>
  );
};
export default ApiCallProvider;
