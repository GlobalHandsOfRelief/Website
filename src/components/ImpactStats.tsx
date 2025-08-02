import { useEffect, useRef, useState } from "react";
import { Users, Heart, Globe, Zap } from "lucide-react";

interface StatItemProps {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
  delay?: number;
}

const StatItem = ({ icon, value, suffix, label, delay = 0 }: StatItemProps) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          
          setTimeout(() => {
            const duration = 2000;
            const steps = 60;
            const increment = value / steps;
            let current = 0;
            
            const timer = setInterval(() => {
              current += increment;
              if (current >= value) {
                setDisplayValue(value);
                clearInterval(timer);
              } else {
                setDisplayValue(Math.floor(current));
              }
            }, duration / steps);
          }, delay);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [value, delay, isVisible]);

  return (
    <div 
      ref={ref}
      className="text-center group"
      data-scroll
      data-scroll-speed="1"
      data-scroll-call="stat-item"
    >
      <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-hope to-trust flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <div className="text-4xl md:text-5xl font-bold text-gradient-impact mb-2">
        {displayValue.toLocaleString()}{suffix}
      </div>
      <p className="text-muted-foreground text-lg">{label}</p>
    </div>
  );
};

const ImpactStats = () => {
  return (
    <section 
      className="section-padding bg-muted/30"
      data-scroll-section
    >
      <div className="container-custom">
        <div 
          className="text-center mb-16"
          data-scroll
          data-scroll-speed="0.5"
          data-scroll-call="stats-header"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-gradient-impact">Impact</span> in Numbers
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See the tangible difference we're making together in communities around the world.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <StatItem
            icon={<Users className="w-10 h-10" />}
            value={250000}
            suffix="+"
            label="Lives Changed"
            delay={0}
          />
          <StatItem
            icon={<Heart className="w-10 h-10" />}
            value={1500}
            suffix="+"
            label="Active Volunteers"
            delay={200}
          />
          <StatItem
            icon={<Globe className="w-10 h-10" />}
            value={50}
            suffix="+"
            label="Countries Reached"
            delay={400}
          />
          <StatItem
            icon={<Zap className="w-10 h-10" />}
            value={10}
            suffix="M+"
            label="Funds Raised"
            delay={600}
          />
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;