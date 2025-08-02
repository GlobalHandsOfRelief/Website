import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, CreditCard, Users, Shield } from "lucide-react";

const DonationCTA = () => {
  const features = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: "100% Secure",
      description: "Your donations are processed with bank-level security"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Direct Impact",
      description: "Funds go directly to programs that need them most"
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Monthly Options",
      description: "Set up recurring donations for sustained impact"
    }
  ];

  return (
    <section 
      className="section-padding relative overflow-hidden"
      data-scroll-section
    >
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          background: 'var(--gradient-warm)',
        }}
        data-scroll
        data-scroll-speed="-1"
      />
      
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div 
            data-scroll
            data-scroll-speed="0.5"
            data-scroll-call="donation-content"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Your <span className="text-gradient-impact">Generosity</span>
              <br />
              Creates Miracles
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Every dollar donated has the power to transform lives. Join thousands of 
              compassionate individuals making a difference in communities worldwide.
            </p>
            
            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-hope/10 flex items-center justify-center text-hope flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div 
            data-scroll
            data-scroll-speed="0.3"
            data-scroll-call="donation-card"
          >
            <Card className="p-8 card-hover">
              <div className="text-center mb-8">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-action to-impact flex items-center justify-center">
                  <CreditCard className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Make a Donation</h3>
                <p className="text-muted-foreground">Choose an amount that feels right for you</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                {['$25', '$50', '$100', '$250'].map((amount) => (
                  <Button 
                    key={amount}
                    variant="outline" 
                    className="h-14 text-lg border-trust text-trust hover:bg-trust hover:text-background"
                  >
                    {amount}
                  </Button>
                ))}
              </div>
              
              <div className="space-y-4">
                <Button className="w-full h-14 text-lg btn-primary">
                  Donate Now
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full text-muted-foreground hover:text-foreground"
                >
                  Learn about monthly giving
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonationCTA;