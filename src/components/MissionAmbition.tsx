import { Card, CardContent } from "@/components/ui/card";
import { Target, Compass } from "lucide-react";

const MissionAmbition = () => {
  return (
    <section className="section-padding" data-scroll-section>
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Mission */}
          <Card 
            className="bg-white border-primary/20 p-8 hover:shadow-blue transition-all duration-500"
            data-scroll 
            data-scroll-speed="0.3"
          >
            <CardContent className="p-0">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-3xl font-bold text-primary">Our Mission</h3>
              </div>
              <p className="text-xl text-muted-foreground leading-relaxed">
                To create lasting positive change in communities worldwide by addressing fundamental needs 
                through sustainable programs in food security, education, and healthcare. We believe every 
                person deserves access to basic necessities and opportunities for growth.
              </p>
            </CardContent>
          </Card>

          {/* Ambition */}
          <Card 
            className="bg-primary text-white p-8 hover:shadow-blue transition-all duration-500"
            data-scroll 
            data-scroll-speed="0.4"
          >
            <CardContent className="p-0">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                  <Compass className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-white">Our Ambition</h3>
              </div>
              <p className="text-xl text-white/90 leading-relaxed">
                To become a global catalyst for hope, reaching millions of lives and inspiring 
                a movement of compassion that transcends borders. We envision a world where 
                no one is left behind and every community has the resources to thrive.
              </p>
            </CardContent>
          </Card>

        </div>
      </div>
    </section>
  );
};

export default MissionAmbition;