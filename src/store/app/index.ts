import { appSlice } from './app';

const appReducer = appSlice.reducer;
const {
  setMaxmizeState,
  toggleSidebar,
  toggleTheme,
  initAppState,
  setHeight,
  setManager,
  setWidth,
} = appSlice.actions;

export {
  appReducer,
  setMaxmizeState,
  toggleSidebar,
  toggleTheme,
  initAppState,
  setHeight,
  setManager,
  setWidth,
};
