import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import Header from "@/components/Header";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent Successfully!",
      description: "Thank you for reaching out. We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+(212) 920- 7587"]
    },
    {
      icon: Mail,
      title: "Email",
      details: ["anthony@globalhandsofrelief.org"]
    },
    {
      icon: MapPin,
      title: "Address",
      details: ["123 Street", "City, State 12345"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-gradient-to-br from-blue-light to-background" />
        
        <div className="container-custom relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-black mb-6 text-primary">
              Contact Us
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Form */}
            <Card className="bg-white border-primary/20 p-8 shadow-blue">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-3xl font-bold text-primary mb-4">
                  Send Us a Message
                </CardTitle>
                <CardDescription className="text-lg">
                  Fill out the form below and we'll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-lg font-semibold text-primary">
                        Your Name
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Enter your full name"
                        className="mt-2 h-12 text-lg border-primary/30 focus:border-primary"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email" className="text-lg font-semibold text-primary">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="your@email.com"
                        className="mt-2 h-12 text-lg border-primary/30 focus:border-primary"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="subject" className="text-lg font-semibold text-primary">
                      Subject
                    </Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      placeholder="What is this about?"
                      className="mt-2 h-12 text-lg border-primary/30 focus:border-primary"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="message" className="text-lg font-semibold text-primary">
                      Your Message
                    </Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Tell us how we can help you..."
                      className="mt-2 min-h-32 text-lg border-primary/30 focus:border-primary"
                      required
                    />
                  </div>
                  
                  <Button type="submit" className="bg-primary hover:bg-blue-dark text-white w-full text-xl py-6">
                    <Send className="w-6 h-6 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              <h3 className="text-3xl font-bold text-primary mb-8">
                Get In Touch
              </h3>
              
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <Card key={index} className="bg-white border-primary/20 p-6 hover:shadow-light transition-all duration-300">
                    <CardContent className="p-0">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-primary mb-2">
                            {info.title}
                          </h4>
                          {info.details.map((detail, idx) => (
                            <p key={idx} className="text-lg text-foreground font-medium">
                              {detail}
                            </p>
                          ))}
                          <p className="text-muted-foreground mt-2">
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

<section className="section-padding bg-blue-light/20">
  <div className="container-custom">
    <div className="text-center mb-12">
      <h3 className="text-3xl font-bold text-primary mb-4">
        Find Us
      </h3>
      <p className="text-lg text-muted-foreground">
        Visit our office during business hours or reach out digitally anytime.
      </p>
    </div>

    <div className="bg-white rounded-lg p-8 text-center border border-primary/20">
      {/* Wrap this in a clickable link */}
      <a
        href="https://www.google.com/maps/place/Prasads+Multiplex/@17.4129805,78.4631181,17z/data=!3m2!4b1!5s0x3bcb975ae4c2970d:0x2ee084f3e34a5e15!4m6!3m5!1s0x3bcb975afb4afadd:0xf89ea8407df6c84!8m2!3d17.4129805!4d78.465693!16s%2Fg%2F11bwpm1dpl?entry=ttu&g_ep=EgoyMDI1MTAxMi4wIKXMDSoASAFQAw%3D%3D"
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full h-64 bg-gradient-to-br from-blue-light to-primary/20 rounded-lg flex items-center justify-center hover:shadow-lg transition-all duration-300"
      >
        <div className="text-center">
          <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
          <h4 className="text-2xl font-bold text-primary mb-2">
            Interactive Map
          </h4>
          <p className="text-muted-foreground hover:text-primary transition-colors duration-200">
            123 Street, City, State 12345
          </p>
        </div>
      </a>
    </div>
  </div>
</section>

    </div>
  );
};

export default ContactPage;