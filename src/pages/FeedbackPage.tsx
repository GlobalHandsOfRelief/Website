import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Heart, Star, MessageCircle, Send, Sparkles } from "lucide-react";
import Header from "@/components/Header";

const FeedbackPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    rating: 0
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "✨ Thank you for your amazing feedback!",
      description: "Your words of kindness inspire us to create even more magic! 💫",
    });
    setFormData({ name: "", email: "", message: "", rating: 0 });
  };

  const testimonials = [
    {
      name: "Sarah Johnson",
      message: "This organization literally changed my life! The support I received was incredible and the community is so warm and welcoming. 💕",
      rating: 5,
      location: "New York, USA"
    },
    {
      name: "Miguel Rodriguez",
      message: "Amazing work! I've been volunteering for 2 years and every day brings new joy. The impact we make together is truly magical! ✨",
      rating: 5,
      location: "Madrid, Spain"
    },
    {
      name: "Priya Patel",
      message: "The education program helped my children so much. I'm forever grateful for the bright future you've given my family! 🌟",
      rating: 5,
      location: "Mumbai, India"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ background: 'var(--gradient-rainbow)' }} />
        
        <div className="container-custom relative z-10">
          <div className="text-center mb-16">
            <div className="mb-8">
              <MessageCircle className="w-24 h-24 mx-auto text-gradient-rainbow pulse-bright" />
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-6">
              Share Your <span className="text-gradient-sunset">Amazing</span> Story
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              ✨ Your voice matters! Tell us how we can make our mission even more magical together ✨
            </p>
          </div>
        </div>
      </section>

      {/* Feedback Form Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Feedback Form */}
            <Card className="card-hover p-8">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-3xl font-bold text-gradient-rainbow mb-4">
                  ✨ Send Us Your Thoughts
                </CardTitle>
                <CardDescription className="text-lg">
                  We'd love to hear from you! Your feedback helps us spread more joy and hope.
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-lg font-semibold text-magenta-pink">
                      Your Beautiful Name
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Tell us your name! ✨"
                      className="mt-2 h-12 text-lg border-electric-blue/30 focus:border-magenta-pink"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="text-lg font-semibold text-electric-blue">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="your@email.com 💫"
                      className="mt-2 h-12 text-lg border-electric-blue/30 focus:border-electric-blue"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="rating" className="text-lg font-semibold text-sunset-orange">
                      How Amazing Was Your Experience?
                    </Label>
                    <div className="flex gap-2 mt-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Button
                          key={star}
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setFormData({...formData, rating: star})}
                          className="p-2 hover:scale-125 transition-all"
                        >
                          <Star 
                            className={`w-8 h-8 ${
                              star <= formData.rating 
                                ? 'text-lime-yellow fill-current' 
                                : 'text-muted-foreground'
                            }`} 
                          />
                        </Button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="message" className="text-lg font-semibold text-vibrant-green">
                      Your Inspiring Message
                    </Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Share your story, suggestions, or just spread some love! 💖"
                      className="mt-2 min-h-32 text-lg border-electric-blue/30 focus:border-vibrant-green"
                      required
                    />
                  </div>
                  
                  <Button type="submit" className="btn-rainbow w-full text-xl py-6">
                    <Send className="w-6 h-6 mr-2" />
                    Send Your Amazing Feedback ✨
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Testimonials */}
            <div>
              <h3 className="text-3xl font-bold text-gradient-ocean mb-8 text-center">
                💫 What Our Amazing Community Says
              </h3>
              
              <div className="space-y-6">
                {testimonials.map((testimonial, index) => (
                  <Card key={index} className="card-hover">
                    <CardContent className="p-6">
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-lime-yellow fill-current" />
                        ))}
                      </div>
                      
                      <p className="text-muted-foreground mb-4 text-lg leading-relaxed">
                        "{testimonial.message}"
                      </p>
                      
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-electric-blue to-magenta-pink flex items-center justify-center">
                          <Heart className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-gradient-sunset">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-6 text-gradient-rainbow" />
          <h2 className="text-4xl font-bold mb-6 text-gradient-rainbow">
            Ready to Create More Magic Together?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of amazing people making a difference every single day! ✨
          </p>
          <Button className="btn-sunset text-xl px-12 py-6">
            🌟 Get Involved Today
          </Button>
        </div>
      </section>
    </div>
  );
};

export default FeedbackPage;