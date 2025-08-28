import { authSlice } from './auth';

const authReducer = authSlice.reducer;
const { setLogout, setLogin } = authSlice.actions;

export { authReducer, setLogout, setLogin };
