import { useState, useEffect } from 'react';

const useMobileSize = () => {
  const [isMobile, setIsMobile] = useState<boolean | undefined>(undefined);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 420);
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return isMobile;
};

export default useMobileSize;

