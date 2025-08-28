import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { IStore } from '../store/store';

export const useTheme = () => {
  const theme = useSelector((store: IStore) => store.app.theme);

  useEffect(() => {
    if (theme === 'dark') {
      document?.body?.classList?.add('dark-theme');
    } else {
      document?.body?.classList?.remove('dark-theme');
    }
  }, [theme]);
};
