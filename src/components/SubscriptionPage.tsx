import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Check, Crown, Zap, Users, TrendingUp, Shield, Rocket, Star } from 'lucide-react';
import { AuthState } from '../App';
import { AdSenseBlock } from './AdSenseBlock';
import { toast } from "sonner@2.0.3";

interface SubscriptionPageProps {
  onNavigate: (page: string) => void;
  authState: AuthState;
  onShowAuth: (show: boolean) => void;
  onUpgrade: (plan: 'premium') => void;
}

export function SubscriptionPage({ onNavigate, authState, onShowAuth, onUpgrade }: SubscriptionPageProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubscribe = async () => {
    if (!authState.isAuthenticated) {
      onShowAuth(true);
      return;
    }

    if (authState.user?.subscription === 'premium') {
      toast.info('You are already a premium member!');
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      onUpgrade('premium');
      setIsProcessing(false);
      toast.success('Welcome to Premium! 🎉');
    }, 2000);
  };

  const premiumFeatures = [
    {
      category: "Alpha Calls",
      features: [
        "Unlimited premium calls with 92% win rate",
        "Early access to all signals (24hrs before free users)",
        "Detailed analysis and risk assessment",
        "Entry, target, and stop-loss levels",
        "Real-time trade alerts via Telegram/Discord"
      ]
    },
    {
      category: "Education & Tools",
      features: [
        "Complete meme coin trading course ($500 value)",
        "Private webinars with expert traders",
        "Rug detection tools and contract analysis",
        "Portfolio tracking and performance analytics",
        "Tax optimization strategies"
      ]
    },
    {
      category: "Community Access",
      features: [
        "VIP Discord/Telegram channels",
        "Direct access to trading mentors",
        "Weekly AMAs with successful traders",
        "Collaboration with other premium members",
        "First access to new features and tools"
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-16 bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl primary-gradient flex items-center justify-center">
              <Crown className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-4xl text-gradient font-bold">Premium Membership</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join the elite community of successful meme coin traders. Get exclusive alpha, 
            proven strategies, and direct access to our expert team.
          </p>
        </div>

        {/* Main Pricing Card */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="neon-card border-primary/50 relative overflow-hidden">
            {/* Popular badge */}
            <div className="absolute top-4 right-4">
              <Badge className="primary-gradient text-primary-foreground border-0 font-semibold">
                <Star className="w-3 h-3 mr-1" />
                Most Popular
              </Badge>
            </div>
            
            <CardHeader className="text-center pb-8">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl primary-gradient flex items-center justify-center">
                <Crown className="w-10 h-10 text-primary-foreground" />
              </div>
              <CardTitle className="text-3xl text-foreground mb-2">Premium Membership</CardTitle>
              <p className="text-muted-foreground">Everything you need to dominate meme coin trading</p>
              
              <div className="mt-8">
                <div className="text-6xl font-bold text-gradient mb-2">$100</div>
                <div className="text-muted-foreground">per month • Cancel anytime</div>
                <div className="text-sm text-green-600 mt-2">
                  💰 Members average $2,847 profit in first month
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-8">
              {/* Key Stats */}
              <div className="grid md:grid-cols-4 gap-6 p-6 bg-secondary/20 rounded-lg">
                {[
                  { label: "Win Rate", value: "92%", icon: TrendingUp },
                  { label: "Avg Gain", value: "347%", icon: Rocket },
                  { label: "Members", value: "1,200+", icon: Users },
                  { label: "Calls/Month", value: "15-20", icon: Zap }
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <stat.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Features Grid */}
              <div className="grid md:grid-cols-3 gap-8">
                {premiumFeatures.map((category, index) => (
                  <div key={index}>
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-primary" />
                      {category.category}
                    </h3>
                    <ul className="space-y-3">
                      {category.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3 text-sm">
                          <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="text-center pt-8 border-t border-border">
                {authState.user?.subscription === 'premium' ? (
                  <div className="space-y-4">
                    <Badge className="text-lg px-6 py-2 primary-gradient text-primary-foreground border-0">
                      <Crown className="w-4 h-4 mr-2" />
                      You're already Premium!
                    </Badge>
                    <p className="text-muted-foreground">
                      Enjoy your exclusive access to all premium features
                    </p>
                    <Button
                      onClick={() => onNavigate('alpha')}
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      View Premium Calls
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Button
                      onClick={handleSubscribe}
                      disabled={isProcessing}
                      className="text-xl px-12 py-6 primary-gradient text-primary-foreground font-bold hover:opacity-90 glow-effect"
                    >
                      {isProcessing ? (
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
                          Processing...
                        </div>
                      ) : (
                        <>
                          <Zap className="w-5 h-5 mr-2" />
                          {authState.isAuthenticated ? 'Upgrade to Premium' : 'Get Premium Access'}
                          <Rocket className="w-5 h-5 ml-2" />
                        </>
                      )}
                    </Button>
                    <p className="text-sm text-muted-foreground">
                      🔒 Secure payment • 30-day money-back guarantee • Cancel anytime
                    </p>
                    {!authState.isAuthenticated && (
                      <p className="text-xs text-muted-foreground">
                        Don't have an account? You'll be prompted to create one.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Social Proof */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-center text-foreground mb-8">
            What Premium Members Are Saying
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: "CryptoWhale_88",
                profit: "+$127k in 3 months",
                text: "The premium calls are absolutely insane. Made my yearly salary in 3 months. Worth every penny!",
                avatar: "🐋"
              },
              {
                name: "MoonHunter",
                profit: "+$89k in 2 months", 
                text: "Finally found real alpha. The early access alone pays for the subscription 10x over.",
                avatar: "🚀"
              },
              {
                name: "DegenQueen",
                profit: "+$234k in 6 months",
                text: "Best investment I've ever made. The education and community are worth more than the signals.",
                avatar: "👑"
              },
              {
                name: "DiamondHodler",
                profit: "+$156k in 4 months",
                text: "The rug protection tools saved me from 3 major scams. Premium pays for itself.",
                avatar: "💎"
              }
            ].map((testimonial, index) => (
              <Card key={index} className="glass-card border-border">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-2xl">{testimonial.avatar}</div>
                    <div>
                      <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                      <div className="text-green-600 font-bold text-sm">{testimonial.profit}</div>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                  <div className="flex mt-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* AdSense */}
        <div className="mb-16">
          <AdSenseBlock size="rectangle" title="Recommended Trading Tools" />
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-center text-foreground mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "How does the 30-day money-back guarantee work?",
                a: "If you're not completely satisfied within 30 days, we'll refund 100% of your payment, no questions asked."
              },
              {
                q: "How many trading signals do you provide per month?",
                a: "Premium members receive 15-20 high-quality signals per month, with an average of 4-5 per week."
              },
              {
                q: "Can I cancel my subscription anytime?",
                a: "Yes, you can cancel anytime from your profile settings. Your access continues until the end of your billing period."
              },
              {
                q: "Do you provide support for beginners?",
                a: "Absolutely! Premium includes our complete trading course and access to mentors who help beginners get started."
              },
              {
                q: "What's the average return for premium members?",
                a: "Our premium members average 347% gains with a 92% win rate, though results vary based on risk management."
              }
            ].map((faq, index) => (
              <Card key={index} className="glass-card border-border">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center">
          <Card className="primary-gradient max-w-2xl mx-auto">
            <CardContent className="p-8 text-center">
              <Crown className="w-12 h-12 mx-auto mb-4 text-primary-foreground" />
              <h2 className="text-2xl font-bold text-primary-foreground mb-4">
                Ready to Join the Elite?
              </h2>
              <p className="text-primary-foreground/90 mb-6">
                Don't miss the next 100x moonshot. Join 1,200+ premium members making life-changing profits.
              </p>
              <Button
                onClick={handleSubscribe}
                disabled={isProcessing || authState.user?.subscription === 'premium'}
                className="bg-white text-primary px-8 py-3 font-bold hover:opacity-90"
              >
                {authState.user?.subscription === 'premium' ? 'Already Premium' : 'Get Premium Now'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}