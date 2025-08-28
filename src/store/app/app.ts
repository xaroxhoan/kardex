import { createSlice } from '@reduxjs/toolkit';
import { upsertConfig } from '../../service';

export interface IAppSlice {
  maxmize?: boolean;
  sidebar: 'open' | 'close';
  theme: 'dark' | 'light';
  manager?: any;
  width?: number;
  height?: number;
  id?: string;
}

const initialState: IAppSlice = {
  sidebar: 'open',
  theme: 'light',
  manager: {},
  width: 1024,
  height: 650,
  id: '',
};

export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setMaxmizeState: (state, { payload }: any) => {
      state.maxmize = payload;
    },

    toggleSidebar: (state) => {
      if (state.sidebar === 'close') {
        state.sidebar = 'open';
      } else {
        state.sidebar = 'close';
      }
    },

    toggleTheme: (state) => {
      if (state.theme === 'light') {
        state.theme = 'dark';
      } else {
        state.theme = 'light';
      }
      const { theme, manager, width, height, id } = state;
      saveAppState({
        theme,
        manager,
        width,
        height,
        id,
      });
    },

    setManager: (state, { payload }: any) => {
      state.manager = payload;
      const { theme, manager, width, height, id } = state;
      saveAppState({
        theme,
        manager,
        width,
        height,
        id,
      });
    },

    setHeight: (state, { payload }: any) => {
      state.height = payload;
      const { theme, manager, width, height, id } = state;
      saveAppState({
        theme,
        manager,
        width,
        height,
        id,
      });
    },

    setWidth: (state, { payload }: any) => {
      state.width = payload;
      const { theme, manager, width, height, id } = state;
      saveAppState({
        theme,
        manager,
        width,
        height,
        id,
      });
    },

    initAppState: (state, { payload }: any) => {
      const { theme, manager, width, height, id } = payload;
      state.theme = theme;
      state.manager = { id: manager?.id, fullName: manager?.fullName };
      state.width = width;
      state.height = height;
      state.id = id;
    },
  },
});

async function saveAppState({ theme, manager, width, height, id }: any) {
  await upsertConfig({
    theme,
    userId: manager?.id || '',
    width,
    height,
    id,
  });
}
