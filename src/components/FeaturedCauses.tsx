import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Droplets, GraduationCap, Home, Trees } from "lucide-react";

interface CauseCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  raised: number;
  goal: number;
  supporters: number;
  image: string;
}

const CauseCard = ({ icon, title, description, raised, goal, supporters, image }: CauseCardProps) => {
  const progress = (raised / goal) * 100;
  
  return (
    <Card 
      className="card-hover overflow-hidden group"
      data-scroll
      data-scroll-speed="0.5"
      data-scroll-call="cause-card"
    >
      <div className="relative h-48 overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-hope/20 to-trust/20 group-hover:scale-110 transition-transform duration-500"
          style={{
            backgroundImage: `url(${image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute top-4 left-4 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-trust">
          {icon}
        </div>
      </div>
      
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Raised</span>
            <span className="font-semibold">${raised.toLocaleString()}</span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Goal: ${goal.toLocaleString()}</span>
            <span className="text-muted-foreground">{supporters} supporters</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter>
        <Button className="w-full btn-primary">
          Support This Cause
        </Button>
      </CardFooter>
    </Card>
  );
};

const FeaturedCauses = () => {
  const causes = [
    {
      icon: <Droplets className="w-6 h-6" />,
      title: "Clean Water Initiative",
      description: "Bringing fresh, clean water to rural communities in need.",
      raised: 125000,
      goal: 200000,
      supporters: 850,
      image: "https://images.unsplash.com/photo-1541844053589-346841d0b34c?w=400&h=300&fit=crop"
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: "Education for All",
      description: "Providing quality education and learning materials to underserved children.",
      raised: 89000,
      goal: 150000,
      supporters: 642,
      image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&h=300&fit=crop"
    },
    {
      icon: <Home className="w-6 h-6" />,
      title: "Emergency Shelter",
      description: "Building safe, temporary housing for families affected by natural disasters.",
      raised: 156000,
      goal: 250000,
      supporters: 923,
      image: "https://images.unsplash.com/photo-1571174771265-8e9dd4ddede1?w=400&h=300&fit=crop"
    },
    {
      icon: <Trees className="w-6 h-6" />,
      title: "Reforestation Project",
      description: "Planting trees and restoring ecosystems for a sustainable future.",
      raised: 78000,
      goal: 120000,
      supporters: 511,
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&h=300&fit=crop"
    }
  ];

  return (
    <section 
      className="section-padding"
      data-scroll-section
    >
      <div className="container-custom">
        <div 
          className="text-center mb-16"
          data-scroll
          data-scroll-speed="0.5"
          data-scroll-call="causes-header"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="text-gradient-hope">Causes</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Support the causes that matter most. Every contribution makes a real difference.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {causes.map((cause, index) => (
            <CauseCard key={index} {...cause} />
          ))}
        </div>
        
        <div 
          className="text-center mt-12"
          data-scroll
          data-scroll-speed="0.3"
          data-scroll-call="causes-cta"
        >
          <Button variant="outline" className="border-trust text-trust hover:bg-trust hover:text-background">
            View All Causes
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCauses;