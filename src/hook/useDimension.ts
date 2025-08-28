import { useEffect, useMemo, useState } from 'react';

export const useDimension = () => {
  const [dim, setDim] = useState(() => {
    const { innerHeight: height, innerWidth: width } = window;
    return { height, width };
  });

  const isMobile = useMemo(() => {
    const { width } = dim;

    return width <= 767;
  }, [dim]);

  const isTablet = useMemo(() => {
    const { width } = dim;

    return width <= 1023 && width > 767;
  }, [dim]);

  const isDesktop = useMemo(() => {
    const { width } = dim;

    return width >= 1024;
  }, [dim]);

  useEffect(() => {
    const handleResizeEvent = () => {
      const { innerHeight: height, innerWidth: width } = window;
      setDim({ height, width });
    };

    window.addEventListener('resize', handleResizeEvent);

    return () => window.addEventListener('resize', handleResizeEvent);
  }, []);

  return { dim, isDesktop, isMobile, isTablet };
};
