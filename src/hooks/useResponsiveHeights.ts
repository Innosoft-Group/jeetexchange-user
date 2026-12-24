import { useCallback, useEffect, useState } from 'react';

const useResponsiveHeights = () => {
  const getHeights = useCallback(() => {
    const width = window.innerWidth;

    if (width >= 1280) {
      // Desktop (xl+)
      return { default: 133, expanded: 330 };
    } else if (width >= 768) {
      // Tablet
      return { default: 133, expanded: 330 };
    } else {
      // Mobile
      return { default: 120, expanded: 360 };
    }
  }, []);

  const [heights, setHeights] = useState(getHeights);

  useEffect(() => {
    const handleResize = () => setHeights(getHeights());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [getHeights]);

  return heights;
};
export default useResponsiveHeights;
