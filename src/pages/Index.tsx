import { useEffect } from 'react';
import { useLocomotiveScroll } from '@/hooks/useLocomotiveScroll';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import OurProjects from '@/components/OurProjects';
import MissionAmbition from '@/components/MissionAmbition';
import LatestCauses from '@/components/LatestCauses';
import SocialFooter from '@/components/SocialFooter';

const Index = () => {
  const { scrollRef } = useLocomotiveScroll({
    smooth: true,
    multiplier: 1,
    class: 'is-inview',
  });

  useEffect(() => {
    // Add locomotive scroll classes to html
    document.documentElement.classList.add('has-scroll-smooth');
    
    return () => {
      document.documentElement.classList.remove('has-scroll-smooth');
    };
  }, []);

  return (
    <div ref={scrollRef} data-scroll-container className="min-h-screen">
      <Header />
      <Hero />
      <OurProjects />
      <MissionAmbition />
      <LatestCauses />
      <SocialFooter />
    </div>
  );
};

export default Index;
