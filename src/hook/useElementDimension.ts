import { useEffect, useState } from "react";

export const useElementDimension = (elRef: any) => {
  const [dim, setDim] = useState([elRef?.current?.clientWidth || 0, elRef?.current?.clientHeight || 0])

  useEffect(() => {
    const handleResizeEvent = () => {
      const {clientHeight: height, clientWidth: width} = elRef?.current || {};
      setDim([width, height])
    };

    window.addEventListener('resize', handleResizeEvent);

    return () => window.addEventListener('resize', handleResizeEvent);
  }, []);

  return dim;
}