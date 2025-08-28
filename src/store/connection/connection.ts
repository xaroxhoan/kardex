import { createSlice } from '@reduxjs/toolkit';

export interface IConnectionModel {
  port: number;
  username: string;
  password: string;
  database: string;
  status: boolean;
}

const initialState: IConnectionModel = {
  port: 3306,
  username: 'root',
  password: 'Admin',
  database: 'tech-eq',
  status: false,
};

const connectionSlice = createSlice({
  name: 'connection',
  initialState,
  reducers: {
    setConnectionStatus: (state, { payload }: any) => {
      state.status = payload;
    },
  },
});

const connetionReducer = connectionSlice.reducer;
const { setConnectionStatus } = connectionSlice.actions;

export { connetionReducer, setConnectionStatus };
