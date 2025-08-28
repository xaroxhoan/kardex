import { createSlice } from '@reduxjs/toolkit';

export interface IAuthState {
  isLoggedIn: boolean;
  user?: any;
}

const initialState: IAuthState = {
  isLoggedIn: false,
  user: null,
  // user: {
  //   id: '628d78fe-c12c-407c-8690-63fdab6d7f7b',
  //   createdAt: '2024-03-27T09:13:19.000Z',
  //   updatedAt: '2024-03-27T09:13:19.000Z',
  //   deletedAt: null,
  //   fullName: 'ادمین',
  //   password: '41446d696e32303234',
  //   isFanni: true,
  //   isAdmin: true,
  //   empNumber: null,
  //   empType: null,
  //   unit: null,
  //   role: null,
  // },
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLogin: (state, { type, payload }: any) => {
      state.isLoggedIn = true;
      state.user = payload;
    },

    setLogout: (state) => {
      state.isLoggedIn = false;
      state.user = null;
    },
  },
});
