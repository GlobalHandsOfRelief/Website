import { useEffect, useRef } from 'react';

interface LocomotiveScrollOptions {
  smooth: boolean;
  multiplier: number;
  class: string;
  scrollFromAnywhere: boolean;
  touchMultiplier: number;
}

export const useLocomotiveScroll = (options: Partial<LocomotiveScrollOptions> = {}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const locomotiveScrollRef = useRef<any>(null);

  useEffect(() => {
    let locomotiveScroll: any;

    const initializeScroll = async () => {
      try {
        const LocomotiveScroll = (await import('locomotive-scroll')).default;
        
        if (scrollRef.current) {
          locomotiveScroll = new LocomotiveScroll({
            el: scrollRef.current,
            smooth: true,
            multiplier: 1,
            class: 'is-inview',
            scrollFromAnywhere: false,
            touchMultiplier: 2,
            ...options,
          });
          
          locomotiveScrollRef.current = locomotiveScroll;
        }
      } catch (error) {
        console.error('Failed to initialize Locomotive Scroll:', error);
      }
    };

    initializeScroll();

    return () => {
      if (locomotiveScroll) {
        locomotiveScroll.destroy();
      }
    };
  }, []);

  const updateScroll = () => {
    if (locomotiveScrollRef.current) {
      locomotiveScrollRef.current.update();
    }
  };

  return { scrollRef, updateScroll, locomotiveScroll: locomotiveScrollRef.current };
};