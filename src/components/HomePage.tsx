import { useState } from 'react';
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Zap, Mail, Users, BookOpen, TrendingUp, Star, ArrowRight, Target, Shield, BarChart3, Rocket, Crown, Trophy } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { AdSenseBlock } from './AdSenseBlock';
import { AuthState } from '../App';
import { toast } from "sonner@2.0.3";

interface HomePageProps {
  onNavigate: (page: string) => void;
  authState: AuthState;
  onShowAuth: (show: boolean) => void;
}

export function HomePage({ onNavigate, authState, onShowAuth }: HomePageProps) {
  const [email, setEmail] = useState('');
  const [showMailingModal, setShowMailingModal] = useState(false);

  const handleSubscribe = () => {
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }
    setEmail('');
    setShowMailingModal(false);
    toast.success('Welcome to the alpha list! 🚀');
  };

  const handleGetStarted = () => {
    if (!authState.isAuthenticated) {
      onShowAuth(true);
    } else {
      onNavigate('subscription');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-primary/10"></div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-gradient-to-r from-primary/20 to-transparent opacity-40 blur-xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-48 h-48 rounded-full bg-gradient-to-r from-secondary-gradient/20 to-transparent opacity-40 blur-xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg primary-gradient flex items-center justify-center">
                  <Rocket className="w-6 h-6 text-primary-foreground" />
                </div>
                <Badge className="primary-gradient text-primary-foreground border-0 px-4 py-1.5 font-semibold">
                  🔥 LIVE MEME SIGNALS
                </Badge>
              </div>
              
              <h1 className="text-5xl lg:text-6xl leading-tight font-bold">
                <span className="text-gradient">
                  Master Meme Coins
                </span>
                <br />
                <span className="text-primary">Like a Pro</span>
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                Join 5,000+ degen traders catching 10x-100x meme coin moonshots. 
                Get early alpha, avoid rugs, and maximize your gains with our proven signals.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  className="primary-gradient text-primary-foreground px-8 py-6 text-lg hover:opacity-90 shadow-xl glow-effect font-semibold"
                  onClick={handleGetStarted}
                >
                  <Zap className="w-5 h-5 mr-2" />
                  {authState.isAuthenticated ? 'Upgrade to Premium' : 'Get Started Free'}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                
                <Dialog open={showMailingModal} onOpenChange={setShowMailingModal}>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-6 text-lg font-semibold"
                    >
                      <Mail className="w-5 h-5 mr-2" />
                      Free Alpha Alerts
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="glass-card border-border shadow-2xl">
                    <DialogHeader>
                      <DialogTitle className="text-2xl text-gradient flex items-center gap-2">
                        <Rocket className="w-6 h-6 text-primary" />
                        Join the Alpha Squad
                      </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 mt-6">
                      <p className="text-muted-foreground">
                        Get exclusive meme coin alpha, market insights, and 10x opportunities 
                        delivered straight to your inbox before they moon! 🚀
                      </p>
                      <div className="flex gap-3">
                        <Input
                          placeholder="Enter your email..."
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="flex-1 bg-input border-border text-foreground"
                        />
                        <Button onClick={handleSubscribe} className="primary-gradient text-primary-foreground font-semibold">
                          Subscribe
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            
            <div className="relative">
              <div className="neon-card rounded-2xl p-1 pulse-glow">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1640340434855-6084b1f4901c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW1lJTIwY3J5cHRvJTIwdHJhZGluZ3xlbnwwfHx8fDE3MjY5NjE4MjV8MA&ixlib=rb-4.0.3&q=80&w=1080"
                  alt="Meme Coin Trading"
                  className="w-full h-96 object-cover rounded-2xl"
                />
              </div>
              <div className="absolute -top-4 -right-4 neon-card rounded-xl p-4">
                <div className="text-center">
                  <div className="text-2xl text-primary mb-1 font-bold mono">87%</div>
                  <div className="text-sm text-muted-foreground">Win Rate</div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 neon-card rounded-xl p-4">
                <div className="text-center">
                  <div className="text-xl text-green-600 mb-1 font-bold mono">+2,847%</div>
                  <div className="text-sm text-muted-foreground">Best Call</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-gradient mb-4 font-bold">
              Why Choose DeFiPrincess.fun?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The ultimate platform for meme coin alpha, built by degens for degens.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Rocket className="w-8 h-8" />,
                title: "Early Alpha Calls",
                description: "Get meme coins before they 10x-100x. We find them first, you profit.",
                action: () => onNavigate('alpha'),
                gradient: "success-gradient"
              },
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Live Trading Signals",
                description: "Real-time buy/sell alerts with entry/exit points and risk management.",
                action: () => onNavigate('alpha'),
                gradient: "primary-gradient"
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Rug Protection",
                description: "Avoid honeypots and rugs with our advanced contract analysis.",
                action: () => onNavigate('education'),
                gradient: "warning-gradient"
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Degen Community",
                description: "Connect with 5,000+ successful meme coin traders and share alpha.",
                action: () => onNavigate('links'),
                gradient: "warning-gradient"
              },
              {
                icon: <Crown className="w-8 h-8" />,
                title: "Premium Access",
                description: "VIP calls, portfolio reviews, and direct access to our top traders.",
                action: () => onNavigate('subscription'),
                gradient: "primary-gradient"
              },
              {
                icon: <Trophy className="w-8 h-8" />,
                title: "Proven Results",
                description: "Track record of 87% win rate and $2M+ profits for our community.",
                action: () => onNavigate('alpha'),
                gradient: "success-gradient"
              }
            ].map((feature, index) => (
              <Card 
                key={index} 
                className="glass-card border-border hover:shadow-2xl hover:glow-effect transition-all duration-300 cursor-pointer group"
                onClick={feature.action}
              >
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-xl flex items-center justify-center ${feature.gradient} text-primary-foreground group-hover:scale-110 transition-transform`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl mb-4 text-foreground font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-gradient mb-4 font-bold">
              Trusted by Meme Coin Degens
            </h2>
            <div className="grid md:grid-cols-4 gap-8 mt-12">
              {[
                { label: "Active Traders", value: "5,247", icon: <Users className="w-6 h-6" /> },
                { label: "Win Rate", value: "87%", icon: <Target className="w-6 h-6" /> },
                { label: "Total Profits", value: "$2.1M+", icon: <BarChart3 className="w-6 h-6" /> },
                { label: "Moonshots Found", value: "342", icon: <Rocket className="w-6 h-6" /> }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-xl primary-gradient flex items-center justify-center text-primary-foreground">
                    {stat.icon}
                  </div>
                  <div className="text-4xl text-primary mb-2 font-bold mono">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AdSense Placement */}
      <section className="py-12 bg-secondary/20">
        <div className="container mx-auto px-4">
          <AdSenseBlock size="banner" title="Sponsored" className="mb-8" />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-gradient mb-4 font-bold">
              Success Stories
            </h2>
            <p className="text-xl text-muted-foreground">
              Real traders, real profits
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "DegenApe47",
                profit: "+$47k",
                text: "Hit 3 100x calls this month thanks to DeFiPrincess. This is absolutely insane! 🚀",
                avatar: "🦍"
              },
              {
                name: "CryptoMoonGirl",
                profit: "+$23k",
                text: "Finally found alpha that actually works. Their PEPE call made me 50x my investment.",
                avatar: "🌙"
              },
              {
                name: "DiamondHands",
                profit: "+$89k",
                text: "Been following for 6 months. Multiple 10x-50x wins. Best meme coin service period.",
                avatar: "💎"
              }
            ].map((testimonial, index) => (
              <Card key={index} className="glass-card border-border">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-2xl">{testimonial.avatar}</div>
                    <div>
                      <h4 className="text-foreground font-semibold">{testimonial.name}</h4>
                      <div className="text-green-600 font-bold mono">{testimonial.profit}</div>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">"{testimonial.text}"</p>
                  <div className="flex mt-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 primary-gradient">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <Rocket className="w-16 h-16 text-primary-foreground mx-auto mb-8" />
            <h2 className="text-4xl text-primary-foreground mb-6 font-bold">
              Ready to Catch the Next 100x Moonshot?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
              Join thousands of degens who've 10x'd their portfolios with our premium meme coin signals. 
              Don't miss the next PEPE, DOGE, or SHIB! 🚀
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-primary px-8 py-6 text-lg hover:opacity-90 font-semibold"
                onClick={handleGetStarted}
              >
                <Zap className="w-5 h-5 mr-2" />
                {authState.isAuthenticated ? 'Upgrade Now' : 'Start Free Trial'}
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-6 text-lg font-semibold"
                onClick={() => onNavigate('education')}
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Learn First
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}