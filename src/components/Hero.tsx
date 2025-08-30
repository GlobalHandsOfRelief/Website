import { Button } from "@/components/ui/button";
import { Heart, ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section 
      className="min-h-screen flex items-center justify-center relative overflow-hidden section-padding"
      data-scroll-section
    >
      <div className="container-custom text-center relative z-10">
        <div 
          className="mb-12"
          data-scroll
          data-scroll-speed="2"
          data-scroll-call="hero-icon"
        >
          <div className="relative">
            <Heart className="w-32 h-32 mx-auto text-primary animate-pulse" />
          </div>
        </div>
        
        <h1 
          className="text-6xl md:text-7xl lg:text-8xl font-black leading-tight mb-8 text-primary"
          data-scroll
          data-scroll-speed="1"
          data-scroll-call="hero-title"
        >
          Small changes
          <br />
          <span className="text-blue-accent">Make</span>
          <br />
          <span className="text-blue-dark">Big impact</span>
        </h1>
        
        <p 
          className="text-2xl md:text-3xl text-muted-foreground max-w-4xl mx-auto mb-16 leading-relaxed font-medium"
          data-scroll
          data-scroll-speed="0.5"
          data-scroll-call="hero-subtitle"
        >
          Transform lives through compassion and community. Every donation makes a difference, 
          every action creates hope, and together we build a better world.
        </p>
        
        <div 
          className="flex flex-col sm:flex-row gap-8 justify-center items-center"
          data-scroll
          data-scroll-speed="0.3"
          data-scroll-call="hero-cta"
        >
          <Link to="/payment">
            <Button className="bg-primary hover:bg-blue-dark text-white text-xl px-12 py-6 rounded-full shadow-blue">
              Start Making Impact
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white text-xl px-12 py-6 rounded-full">
              Learn More
            </Button>
          </Link>
        </div>
      </div>
      
      <div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        data-scroll
        data-scroll-speed="1"
      >
        <div className="animate-bounce">
          <ArrowDown className="w-8 h-8 text-primary" />
        </div>
      </div>
      
      {/* Background gradient overlay */}
      <div 
        className="absolute inset-0 opacity-5 bg-gradient-to-br from-blue-light to-background"
        data-scroll
        data-scroll-speed="-2"
      />
    </section>
  );
};

export default Hero;