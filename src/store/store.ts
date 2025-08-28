import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import { createLogger } from 'redux-logger';
import {thunk} from 'redux-thunk';
import { appReducer } from './app';
import { IAppSlice } from './app/app';
import { authReducer } from './auth';
import { IAuthState } from './auth/auth';
import { connetionReducer, IConnectionModel } from './connection/connection';

export interface IStore {
  app: IAppSlice;
  auth: IAuthState;
  connection: IConnectionModel;
}

const logger = createLogger({
  timestamp: true
})

const reducer = combineReducers({
  app: appReducer,
  connection: connetionReducer,
  auth: authReducer,
});

export const store = configureStore({
  reducer,
  middleware: (getDefualtMiddlware) => getDefualtMiddlware().concat([thunk, logger]),
});
