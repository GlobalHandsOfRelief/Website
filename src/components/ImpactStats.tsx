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
    <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-electric-blue to-magenta-pink flex items-center justify-center text-white shadow-lg group-hover:scale-125 transition-all duration-500 pulse-bright">
        {icon}
      </div>
      <div className="text-5xl md:text-6xl font-black text-gradient-rainbow mb-4">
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
          className="text-center mb-20"
          data-scroll
          data-scroll-speed="0.5"
          data-scroll-call="stats-header"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-8">
            Our <span className="text-gradient-rainbow">Amazing</span> Impact
          </h2>
          <p className="text-2xl text-muted-foreground max-w-3xl mx-auto font-medium">
            ✨ Witness the incredible difference we're creating together across the globe! ✨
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