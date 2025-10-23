import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Users, HandHeart, Globe, Award, Target } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialFooter from "@/components/SocialFooter";
import { Link } from "react-router-dom";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-blue-light/20 to-background">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-black mb-6 text-primary">
              About Us
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Discover our journey, mission, and the impact we're making together in communities worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* How Did It Come Into Existence */}
      <section className="section-padding">
        <div className="container-custom">
          <Card className="bg-white border-primary/20 p-8 hover:shadow-blue transition-all duration-500">
            <CardContent className="p-0">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-4xl font-bold text-primary">How Did It Come Into Existence?</h2>
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p className="text-xl leading-relaxed mb-6">
The idea for Global Hands of Relief took root during Anthony Domathoti's encounters with communities struggling to rebuild after natural disasters.
                </p>
                <p className="text-xl leading-relaxed mb-6">
Witnessing the gaps in resources and the overwhelming challenges survivors faced, Anthony decided to act. With a clear mission to provide essential resources, compassionate support, and long-term solutions, he brought together a diverse team of individuals committed to creating meaningful change.
                </p>
                <p className="text-xl leading-relaxed">
Anthony’s leadership and dedication laid the foundation for an organization built on collective action and a commitment to human dignity. Over time, Global Hands of Relief grew into a global initiative, mobilizing resources, forging partnerships, and reaching those in need with life-changing assistance. Its mission to empower communities and create lasting change continues to inspire its work today.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="section-padding bg-blue-light/30">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-primary">
              Our Core Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              These principles guide everything we do and shape how we approach our mission.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Rebuilding Communities */}
            <Card className="bg-primary text-white p-8 hover:shadow-blue transition-all duration-500 hover:-translate-y-2">
              <CardContent className="p-0 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-white/20 flex items-center justify-center">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Rebuilding Communities with Compassion
                </h3>
                <p className="text-white/90 leading-relaxed">
At Global Hands of Relief, we believe every community deserves the opportunity to rebuild and thrive. Our mission focuses on providing essential resources and support to communities facing hardship, helping them restore stability and lay the groundwork for a brighter future. By addressing each community’s unique needs, we empower people to rebuild with dignity and resilience.
                </p>
              </CardContent>
            </Card>

            {/* Inspiring Acts of Kindness */}
            <Card className="bg-white border-primary/20 p-8 hover:shadow-blue transition-all duration-500 hover:-translate-y-2">
              <CardContent className="p-0 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <HandHeart className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">
                  Inspiring Acts of Kindness
                </h3>
                <p className="text-muted-foreground leading-relaxed">
Doing good for others is at the heart of what we do. Through compassionate outreach and collaboration, we aim to inspire a culture of kindness that extends beyond immediate relief efforts. By treating each person with respect and empathy, we build meaningful connections that uplift lives and spread positivity.
                </p>
              </CardContent>
            </Card>

            {/* Fostering Social Responsibility */}
            <Card className="bg-blue-dark text-white p-8 hover:shadow-blue transition-all duration-500 hover:-translate-y-2">
              <CardContent className="p-0 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-white/20 flex items-center justify-center">
                  <Globe className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Fostering Social Responsibility
                </h3>
                <p className="text-white/90 leading-relaxed">
Global Hands of Relief is dedicated to fostering a sense of social responsibility that encourages lasting change. We work to raise awareness and engage communities and partners in actions that benefit society as a whole. Through education, empowerment, and hands-on involvement, we aim to create a world where giving back is a shared commitment and collective responsibility.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Impact */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="/photo.png" 
                alt="Hands reaching toward each other with heart shape against sunset - symbolizing hope, compassion and community connection"
                className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
              />
            </div>
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-4xl font-bold text-primary">Our Impact</h2>
              </div>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Every hand extended in kindness creates a ripple of hope that touches countless lives. 
                Through the generosity of our community and the dedication of our volunteers, we've 
                been able to create meaningful change across the globe.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-blue-light/20 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">90,000+</div>
                  <div className="text-muted-foreground">Lives Touched</div>
                </div>
                <div className="text-center p-4 bg-blue-light/20 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">50+</div>
                  <div className="text-muted-foreground">Communities Served</div>
                </div>
                <div className="text-center p-4 bg-blue-light/20 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">500+</div>
                  <div className="text-muted-foreground">Active Volunteers</div>
                </div>
                <div className="text-center p-4 bg-blue-light/20 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">25+</div>
                  <div className="text-muted-foreground">Countries Reached</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Do This */}
      <section className="section-padding bg-blue-light/30">
        <div className="container-custom">
          <Card className="bg-primary text-white p-12 hover:shadow-blue transition-all duration-500">
            <CardContent className="p-0 text-center">
              <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-white/20 flex items-center justify-center">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                Why We Do This
              </h2>
              <p className="text-2xl text-white/90 leading-relaxed max-w-4xl mx-auto mb-8">
                "Global Hands of Relief was born out of a deep sense of compassion and a commitment to empowering communities in their most vulnerable moments. Anthony Domathoti, deeply moved by the devastating impacts of natural disasters and calamities around the world, envisioned an organization that could deliver not just immediate relief but also sustainable solutions. He recognized the critical need for a focused, compassionate response that uplifts lives and fosters resilience, while inspiring hope in the face of adversity."
              </p>
              <div className="w-24 h-1 bg-white/30 mx-auto"></div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-primary">
              Join Our Journey
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Every story of hope begins with someone who believes change is possible. 
              Be part of our mission to create a more compassionate world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/payment">
              <Button size="lg" className="bg-primary hover:bg-blue-dark text-white px-8 py-3">
                Get Involved
              </Button>
              </Link>
              <Link to="/contact">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-3">
                Learn More
              </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      

      <SocialFooter />
    </div>
  );
};

export default AboutPage;