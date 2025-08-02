import { Button } from "@/components/ui/button";
import { Heart, ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section 
      className="min-h-screen flex items-center justify-center relative overflow-hidden section-padding"
      data-scroll-section
    >
      <div className="container-custom text-center relative z-10">
        <div 
          className="mb-8"
          data-scroll
          data-scroll-speed="2"
          data-scroll-call="hero-icon"
        >
          <Heart className="w-24 h-24 mx-auto text-action animate-pulse" />
        </div>
        
        <h1 
          className="hero-text mb-6"
          data-scroll
          data-scroll-speed="1"
          data-scroll-call="hero-title"
        >
          Changing Lives
          <br />
          <span className="text-gradient-hope">Together</span>
        </h1>
        
        <p 
          className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed"
          data-scroll
          data-scroll-speed="0.5"
          data-scroll-call="hero-subtitle"
        >
          Join our mission to create lasting change in communities worldwide. 
          Every donation, every volunteer hour, every act of kindness matters.
        </p>
        
        <div 
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          data-scroll
          data-scroll-speed="0.3"
          data-scroll-call="hero-cta"
        >
          <Button className="btn-primary">
            Donate Now
          </Button>
          <Button variant="outline" className="border-hope text-hope hover:bg-hope hover:text-background">
            Learn Our Story
          </Button>
        </div>
      </div>
      
      <div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        data-scroll
        data-scroll-speed="1"
      >
        <ArrowDown className="w-6 h-6 text-muted-foreground" />
      </div>
      
      {/* Background gradient overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          background: 'var(--gradient-hero)',
        }}
        data-scroll
        data-scroll-speed="-2"
      />
    </section>
  );
};

export default Hero;