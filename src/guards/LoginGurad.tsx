import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import Login from '../views/Login';

const LoginGuard: React.FC<any> = () => {
  const { isLoggedIn } = useSelector((s: any) => s?.auth);

  useEffect(() => {}, [isLoggedIn]);

  return isLoggedIn ? <Navigate to={`/panel/dashboard`} replace /> : <Login />;
};
export default LoginGuard;
