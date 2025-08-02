import { useEffect } from 'react';
import { useLocomotiveScroll } from '@/hooks/useLocomotiveScroll';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ImpactStats from '@/components/ImpactStats';
import FeaturedCauses from '@/components/FeaturedCauses';
import DonationCTA from '@/components/DonationCTA';
import Footer from '@/components/Footer';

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
      <ImpactStats />
      <FeaturedCauses />
      <DonationCTA />
      <Footer />
    </div>
  );
};

export default Index;
