import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Utensils, BookOpen, Heart } from "lucide-react";

const OurProjects = () => {
  const projects = [
    {
      id: 1,
      icon: Utensils,
      title: "Food Security",
      description: "Providing nutritious meals and fighting hunger in communities worldwide. Every meal counts towards building a healthier future.",
      impact: "50,000+ meals served",
      color: "text-primary"
    },
    {
      id: 2,
      icon: BookOpen,
      title: "Education Access",
      description: "Empowering children and adults through quality education, literacy programs, and skill development initiatives.",
      impact: "15,000+ students supported",
      color: "text-blue-accent"
    },
    {
      id: 3,
      icon: Heart,
      title: "Healthcare Support",
      description: "Delivering essential medical care, health screenings, and wellness programs to underserved communities.",
      impact: "25,000+ patients treated",
      color: "text-blue-dark"
    }
  ];

  return (
    <section className="section-padding bg-blue-light/30" data-scroll-section>
      <div className="container-custom">
        <div className="text-center mb-16" data-scroll data-scroll-speed="0.5">
          <h2 className="text-5xl md:text-6xl font-black mb-6 text-primary">
            Our Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Making a real difference through focused initiatives that address the most pressing needs in our communities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <Card 
                key={project.id} 
                className="bg-white border-primary/20 hover:shadow-blue transition-all duration-500 hover:-translate-y-2"
                data-scroll 
                data-scroll-speed={0.3 + index * 0.1}
              >
                <CardHeader className="text-center pb-6">
                  <div className={`w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center`}>
                    <IconComponent className={`w-10 h-10 ${project.color}`} />
                  </div>
                  <CardTitle className="text-2xl font-bold text-primary">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-lg text-muted-foreground leading-relaxed mb-6">
                    {project.description}
                  </CardDescription>
                  <div className="bg-blue-light/50 rounded-lg p-4 mb-6">
                    <p className="font-bold text-primary text-lg">
                      {project.impact}
                    </p>
                  </div>
                  <Button className="bg-primary hover:bg-blue-dark text-white w-full">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OurProjects;