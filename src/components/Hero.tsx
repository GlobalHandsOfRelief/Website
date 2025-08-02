import { Button } from "@/components/ui/button";
import { Heart, ArrowDown, Sparkles, Star } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section 
      className="min-h-screen flex items-center justify-center relative overflow-hidden section-padding"
      data-scroll-section
    >
      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Sparkles className="absolute top-20 left-20 w-8 h-8 text-lime-yellow floating" />
        <Star className="absolute top-40 right-32 w-6 h-6 text-magenta-pink floating" style={{animationDelay: '1s'}} />
        <Heart className="absolute bottom-32 left-32 w-10 h-10 text-coral-red floating" style={{animationDelay: '2s'}} />
        <Sparkles className="absolute bottom-20 right-20 w-12 h-12 text-electric-blue floating" style={{animationDelay: '0.5s'}} />
      </div>
      
      <div className="container-custom text-center relative z-10">
        <div 
          className="mb-12"
          data-scroll
          data-scroll-speed="2"
          data-scroll-call="hero-icon"
        >
          <div className="relative">
            <Heart className="w-32 h-32 mx-auto text-gradient-rainbow pulse-bright" />
            <div className="absolute inset-0 w-32 h-32 mx-auto animate-ping">
              <Heart className="w-32 h-32 text-magenta-pink opacity-20" />
            </div>
          </div>
        </div>
        
        <h1 
          className="hero-text mb-8"
          data-scroll
          data-scroll-speed="1"
          data-scroll-call="hero-title"
        >
          Spark
          <br />
          <span className="text-gradient-sunset">Hope</span>
          <br />
          <span className="text-gradient-ocean">Together</span>
        </h1>
        
        <p 
          className="text-2xl md:text-3xl text-muted-foreground max-w-4xl mx-auto mb-16 leading-relaxed font-medium"
          data-scroll
          data-scroll-speed="0.5"
          data-scroll-call="hero-subtitle"
        >
          Transform lives with the power of community. Every smile we create, 
          every dream we nurture, every hope we ignite - 
          <span className="text-gradient-rainbow font-bold"> creates magic!</span>
        </p>
        
        <div 
          className="flex flex-col sm:flex-row gap-8 justify-center items-center"
          data-scroll
          data-scroll-speed="0.3"
          data-scroll-call="hero-cta"
        >
          <Link to="/payment">
            <Button className="btn-rainbow text-xl px-12 py-6">
              ✨ Start Making Magic
            </Button>
          </Link>
          <Link to="/feedback">
            <Button className="btn-sunset text-xl px-12 py-6">
              💫 Share Your Story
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
          <ArrowDown className="w-8 h-8 text-gradient-rainbow" />
        </div>
      </div>
      
      {/* Background gradient overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          background: 'var(--gradient-rainbow)',
        }}
        data-scroll
        data-scroll-speed="-2"
      />
    </section>
  );
};

export default Hero;