import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Users, DollarSign } from "lucide-react";

const LatestCauses = () => {
  const causes = [
    {
      id: 1,
      title: "Emergency Food Relief",
      description: "Providing immediate food assistance to families affected by recent natural disasters.",
      raised: 45000,
      goal: 75000,
      supporters: 320,
      image: "/latestcausespic.png" // Use the imported image
    },
    {
      id: 2,
      title: "School Building Project",
      description: "Constructing a new school facility to educate 500+ children in rural communities.",
      raised: 28000,
      goal: 50000,
      supporters: 185,
      image: "/latestcausespic2.png" // Use the imported image
    },
    {
      id: 3,
      title: "Medical Equipment Fund",
      description: "Purchasing essential medical equipment for community health centers.",
      raised: 15000,
      goal: 30000,
      supporters: 95,
      image: "/latestcausespic3.png" // Use the imported image
    }
  ];

  return (
    <section className="section-padding bg-blue-light/20" data-scroll-section>
      <div className="container-custom">
        <div className="text-center mb-16" data-scroll data-scroll-speed="0.5">
          <h2 className="text-5xl md:text-6xl font-black mb-6 text-primary">
            Latest Causes
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Join our current initiatives and make an immediate impact on lives that need help the most.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {causes.map((cause, index) => {
            const progressPercentage = (cause.raised / cause.goal) * 100;
            
     // ...inside your `causes.map` function...

return (
  <Card 
    key={cause.id} 
    className="bg-white border-primary/20 overflow-hidden hover:shadow-blue transition-all duration-500 hover:-translate-y-2"
    data-scroll 
    data-scroll-speed={0.3 + index * 0.1}
  >
    {/* **Replace this div:** */}
    {/* <div className="h-48 bg-gradient-to-br from-blue-light to-primary/20"></div> */}

    {/* **With this <img> tag:** */}
    <img 
      src={cause.image} 
      alt={cause.title} 
      className="w-full h-48 object-cover" 
    />
    
    <CardHeader>
      <CardTitle className="text-xl font-bold text-primary">
        {cause.title}
      </CardTitle>
      <CardDescription className="text-muted-foreground">
        {cause.description}
      </CardDescription>
    </CardHeader>
    
                <CardContent>
                  <div className="space-y-4">
                    <Progress value={progressPercentage} className="h-3" />
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-primary font-semibold">
                        ${cause.raised.toLocaleString()} raised
                      </span>
                      <span className="text-muted-foreground">
                        ${cause.goal.toLocaleString()} goal
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{cause.supporters} supporters</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        <span>{Math.round(progressPercentage)}% funded</span>
                      </div>
                    </div>
                    
                    <Button className="bg-primary hover:bg-blue-dark text-white w-full mt-4">
                      Support This Cause
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center" data-scroll data-scroll-speed="0.2">
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white px-12 py-3 text-lg">
            View All Causes
          </Button>
        </div>
      </div>
    </section>
  );
};

export default LatestCauses;