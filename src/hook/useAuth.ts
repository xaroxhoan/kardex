import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export const useAuth = () => {
  const initRef = useRef(true);
  const navigate = useNavigate();
  const { isLoggedIn } = useSelector((s: any) => s?.auth);

  useEffect(() => {
    if (initRef?.current) {
      initRef.current = false;
    } else {
      !isLoggedIn && navigate('/login');
    }
  }, [isLoggedIn]);
};
