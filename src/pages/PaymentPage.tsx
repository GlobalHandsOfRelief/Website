import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { CreditCard, Shield, Heart, Gift, Zap, Star, Sparkles } from "lucide-react";
import Header from "@/components/Header";

const PaymentPage = () => {
  const [paymentData, setPaymentData] = useState({
    amount: "",
    frequency: "one-time",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    name: "",
    email: ""
  });
  const { toast } = useToast();

  const predefinedAmounts = [25, 50, 100, 250, 500, 1000];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "🎉 Your donation is processing!",
      description: "Thank you for spreading magic and hope! Your kindness will create amazing change! ✨",
    });
  };

  const features = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: "100% Secure",
      description: "Bank-level security protects your generous donation"
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Direct Impact",
      description: "Your magic goes straight to creating smiles and hope"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Instant Magic",
      description: "Your donation starts creating change immediately"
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
              <Gift className="w-24 h-24 mx-auto text-gradient-rainbow pulse-bright" />
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-6">
              Create <span className="text-gradient-sunset">Magic</span> Today
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              ✨ Your generosity has the power to transform lives and spread joy across the world! ✨
            </p>
          </div>
        </div>
      </section>

      {/* Payment Form Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Payment Form */}
            <Card className="card-hover p-8">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-3xl font-bold text-gradient-rainbow mb-4">
                  💫 Make Your Donation
                </CardTitle>
                <CardDescription className="text-lg">
                  Choose your amount and spread the magic! Every dollar creates smiles.
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Amount Selection */}
                  <div>
                    <Label className="text-lg font-semibold text-magenta-pink mb-4 block">
                      ✨ Choose Your Magic Amount
                    </Label>
                    
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      {predefinedAmounts.map((amount) => (
                        <Button
                          key={amount}
                          type="button"
                          variant={paymentData.amount === amount.toString() ? "default" : "outline"}
                          className={`h-16 text-lg font-bold transition-all ${
                            paymentData.amount === amount.toString() 
                              ? "btn-rainbow" 
                              : "border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white"
                          }`}
                          onClick={() => setPaymentData({...paymentData, amount: amount.toString()})}
                        >
                          ${amount}
                        </Button>
                      ))}
                    </div>
                    
                    <Input
                      type="number"
                      value={paymentData.amount}
                      onChange={(e) => setPaymentData({...paymentData, amount: e.target.value})}
                      placeholder="Or enter custom amount ✨"
                      className="h-12 text-lg border-electric-blue/30 focus:border-magenta-pink"
                    />
                  </div>

                  {/* Frequency Selection */}
                  <div>
                    <Label className="text-lg font-semibold text-electric-blue mb-2 block">
                      💫 Donation Frequency
                    </Label>
                    <Select value={paymentData.frequency} onValueChange={(value) => setPaymentData({...paymentData, frequency: value})}>
                      <SelectTrigger className="h-12 text-lg border-electric-blue/30">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="one-time">🌟 One-time Magic</SelectItem>
                        <SelectItem value="monthly">💖 Monthly Magic</SelectItem>
                        <SelectItem value="quarterly">✨ Quarterly Magic</SelectItem>
                        <SelectItem value="yearly">🎯 Yearly Magic</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Personal Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-lg font-semibold text-sunset-orange">
                        Your Beautiful Name
                      </Label>
                      <Input
                        id="name"
                        value={paymentData.name}
                        onChange={(e) => setPaymentData({...paymentData, name: e.target.value})}
                        placeholder="Your name ✨"
                        className="mt-2 h-12 text-lg border-electric-blue/30 focus:border-sunset-orange"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email" className="text-lg font-semibold text-vibrant-green">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={paymentData.email}
                        onChange={(e) => setPaymentData({...paymentData, email: e.target.value})}
                        placeholder="your@email.com"
                        className="mt-2 h-12 text-lg border-electric-blue/30 focus:border-vibrant-green"
                        required
                      />
                    </div>
                  </div>

                  {/* Payment Details */}
                  <div>
                    <Label className="text-lg font-semibold text-coral-red mb-4 block">
                      💳 Payment Information
                    </Label>
                    
                    <div className="space-y-4">
                      <Input
                        type="text"
                        value={paymentData.cardNumber}
                        onChange={(e) => setPaymentData({...paymentData, cardNumber: e.target.value})}
                        placeholder="1234 5678 9012 3456"
                        className="h-12 text-lg border-electric-blue/30 focus:border-coral-red"
                        required
                      />
                      
                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          type="text"
                          value={paymentData.expiryDate}
                          onChange={(e) => setPaymentData({...paymentData, expiryDate: e.target.value})}
                          placeholder="MM/YY"
                          className="h-12 text-lg border-electric-blue/30 focus:border-coral-red"
                          required
                        />
                        <Input
                          type="text"
                          value={paymentData.cvv}
                          onChange={(e) => setPaymentData({...paymentData, cvv: e.target.value})}
                          placeholder="CVV"
                          className="h-12 text-lg border-electric-blue/30 focus:border-coral-red"
                          required
                        />
                      </div>
                    </div>
                  </div>
                  
                  <Button type="submit" className="btn-rainbow w-full text-xl py-6">
                    <CreditCard className="w-6 h-6 mr-2" />
                    Donate ${paymentData.amount || '0'} & Create Magic ✨
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Security Features & Impact */}
            <div className="space-y-8">
              {/* Security Features */}
              <Card className="card-hover">
                <CardHeader>
                  <CardTitle className="text-2xl text-gradient-ocean flex items-center gap-3">
                    <Shield className="w-8 h-8" />
                    🔒 Your Donation is Safe & Secure
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-electric-blue to-magenta-pink flex items-center justify-center text-white flex-shrink-0">
                        {feature.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1 text-gradient-sunset">{feature.title}</h3>
                        <p className="text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Impact Information */}
              <Card className="card-hover">
                <CardHeader>
                  <CardTitle className="text-2xl text-gradient-rainbow flex items-center gap-3">
                    <Sparkles className="w-8 h-8" />
                    ✨ Your Amazing Impact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-lg bg-gradient-to-br from-electric-blue/10 to-magenta-pink/10 border border-electric-blue/20">
                    <div className="flex items-center gap-3 mb-2">
                      <Star className="w-6 h-6 text-lime-yellow" />
                      <span className="font-bold text-electric-blue">$25</span>
                    </div>
                    <p className="text-muted-foreground">Provides clean water for a family for one month! 💧</p>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-gradient-to-br from-vibrant-green/10 to-lime-yellow/10 border border-vibrant-green/20">
                    <div className="flex items-center gap-3 mb-2">
                      <Star className="w-6 h-6 text-lime-yellow" />
                      <span className="font-bold text-vibrant-green">$100</span>
                    </div>
                    <p className="text-muted-foreground">Sends a child to school for a full semester! 📚</p>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-gradient-to-br from-sunset-orange/10 to-coral-red/10 border border-sunset-orange/20">
                    <div className="flex items-center gap-3 mb-2">
                      <Star className="w-6 h-6 text-lime-yellow" />
                      <span className="font-bold text-sunset-orange">$500</span>
                    </div>
                    <p className="text-muted-foreground">Builds emergency shelter for disaster relief! 🏠</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PaymentPage;