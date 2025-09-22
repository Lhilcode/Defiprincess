import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Crown, MessageSquare, Send, Twitter, Youtube, Instagram, ExternalLink, Users, BookOpen, TrendingUp, Mail } from 'lucide-react';

interface LinksHubProps {
  onNavigate: (page: string) => void;
}

export function LinksHub({ onNavigate }: LinksHubProps) {
  const socialLinks = [
    {
      platform: 'Discord',
      icon: <MessageSquare className="w-6 h-6" />,
      description: 'Join our premium Discord community',
      members: '3,200+',
      url: '#',
      color: 'from-indigo-500 to-purple-600',
      isPremium: true
    },
    {
      platform: 'Telegram',
      icon: <Send className="w-6 h-6" />,
      description: 'Real-time alpha calls and updates',
      members: '5,800+',
      url: '#',
      color: 'from-blue-500 to-cyan-500',
      isPremium: false
    },
    {
      platform: 'Twitter',
      icon: <Twitter className="w-6 h-6" />,
      description: 'Daily market insights and analysis',
      members: '12,500+',
      url: '#',
      color: 'from-sky-400 to-blue-500',
      isPremium: false
    },
    {
      platform: 'YouTube',
      icon: <Youtube className="w-6 h-6" />,
      description: 'Educational videos and live streams',
      members: '8,900+',
      url: '#',
      color: 'from-red-500 to-pink-500',
      isPremium: false
    },
    {
      platform: 'Instagram',
      icon: <Instagram className="w-6 h-6" />,
      description: 'Behind the scenes and lifestyle content',
      members: '15,300+',
      url: '#',
      color: 'from-pink-500 to-rose-500',
      isPremium: false
    }
  ];

  const quickActions = [
    {
      title: 'Premium Subscription',
      description: 'Unlock exclusive alpha calls and premium content',
      icon: <Crown className="w-8 h-8" />,
      action: () => onNavigate('subscription'),
      color: 'royal-gradient',
      featured: true
    },
    {
      title: 'Educational Hub',
      description: 'Access comprehensive crypto learning resources',
      icon: <BookOpen className="w-8 h-8" />,
      action: () => onNavigate('education'),
      color: 'from-emerald-500 to-teal-500',
      featured: false
    },
    {
      title: 'Alpha Calls Archive',
      description: 'View past calls and community testimonials',
      icon: <TrendingUp className="w-8 h-8" />,
      action: () => onNavigate('alpha'),
      color: 'from-amber-500 to-orange-500',
      featured: false
    },
    {
      title: 'Mailing List',
      description: 'Get exclusive updates delivered to your inbox',
      icon: <Mail className="w-8 h-8" />,
      action: () => window.open('#', '_blank'),
      color: 'from-violet-500 to-purple-500',
      featured: false
    }
  ];

  const partnersAndTools = [
    {
      name: 'Binance',
      description: 'Our preferred exchange for trading',
      logo: '🟡',
      url: '#',
      category: 'Exchange'
    },
    {
      name: 'TradingView',
      description: 'Professional charting and analysis',
      logo: '📈',
      url: '#',
      category: 'Analysis'
    },
    {
      name: 'DeFiPulse',
      description: 'Track DeFi protocols and yields',
      logo: '🔄',
      url: '#',
      category: 'DeFi'
    },
    {
      name: 'CoinGecko',
      description: 'Comprehensive crypto data',
      logo: '🦎',
      url: '#',
      category: 'Data'
    },
    {
      name: 'Messari',
      description: 'Professional crypto research',
      logo: '📊',
      url: '#',
      category: 'Research'
    },
    {
      name: 'DeBank',
      description: 'Portfolio tracking and DeFi analytics',
      logo: '🏦',
      url: '#',
      category: 'Portfolio'
    }
  ];

  return (
    <div className="min-h-screen luxury-gradient pt-20 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Crown className="w-8 h-8 text-[var(--gold)]" />
            <ExternalLink className="w-6 h-6 text-[var(--royal-purple)]" />
          </div>
          <h1 className="text-5xl text-gradient mb-4">Royal Links Hub</h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Your gateway to all things Defiprincess. Connect with our community, 
            access premium content, and discover the tools that power our success.
          </p>
        </div>

        {/* Quick Actions */}
        <section className="mb-16">
          <h2 className="text-3xl text-gradient text-center mb-8">Quick Actions</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <Card 
                key={index} 
                className={`glass-card border-0 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group ${
                  action.featured ? 'ring-2 ring-[var(--gold)]' : ''
                }`}
                onClick={action.action}
              >
                <CardContent className="p-6 text-center">
                  {action.featured && (
                    <Badge className="gold-gradient text-white border-0 mb-4">Featured</Badge>
                  )}
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${action.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
                    {action.icon}
                  </div>
                  <h3 className="text-lg text-[var(--royal-purple)] mb-2">{action.title}</h3>
                  <p className="text-gray-600 text-sm">{action.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Social Links */}
        <section className="mb-16">
          <h2 className="text-3xl text-gradient text-center mb-8">Join Our Royal Communities</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {socialLinks.map((social, index) => (
              <Card key={index} className="glass-card border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${social.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
                      {social.icon}
                    </div>
                    {social.isPremium && (
                      <Badge className="gold-gradient text-white border-0">
                        <Crown className="w-3 h-3 mr-1" />
                        Premium
                      </Badge>
                    )}
                  </div>
                  
                  <h3 className="text-xl text-[var(--royal-purple)] mb-2">{social.platform}</h3>
                  <p className="text-gray-600 mb-4">{social.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Users className="w-4 h-4" />
                      {social.members}
                    </div>
                    <Button
                      size="sm"
                      className={social.isPremium ? 'royal-gradient text-white' : `bg-gradient-to-r ${social.color} text-white hover:opacity-90`}
                      onClick={() => social.isPremium ? onNavigate('subscription') : window.open(social.url, '_blank')}
                    >
                      {social.isPremium ? (
                        <>
                          <Crown className="w-4 h-4 mr-1" />
                          Unlock
                        </>
                      ) : (
                        <>
                          Join Now
                          <ExternalLink className="w-4 h-4 ml-1" />
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Tools & Partners */}
        <section className="mb-16">
          <h2 className="text-3xl text-gradient text-center mb-8">Recommended Tools & Partners</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {partnersAndTools.map((tool, index) => (
              <Card key={index} className="glass-card border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-3xl">{tool.logo}</div>
                    <div className="flex-1">
                      <h3 className="text-lg text-[var(--royal-purple)] mb-1">{tool.name}</h3>
                      <Badge variant="outline" className="text-xs">{tool.category}</Badge>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{tool.description}</p>
                  
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="w-full border-[var(--royal-purple)] text-[var(--royal-purple)] hover:bg-[var(--royal-purple)] hover:text-white"
                    onClick={() => window.open(tool.url, '_blank')}
                  >
                    Visit Platform
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="mb-16">
          <Card className="glass-card border-0 shadow-2xl">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="max-w-2xl mx-auto">
                <Mail className="w-16 h-16 mx-auto mb-6 text-[var(--gold)]" />
                <h2 className="text-3xl text-gradient mb-4">Royal Newsletter</h2>
                <p className="text-xl text-gray-700 mb-6">
                  Get exclusive market insights, early access to content, and special community updates 
                  delivered directly to your inbox.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your royal email..."
                    className="flex-1 px-4 py-3 rounded-lg border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--royal-purple)]"
                  />
                  <Button className="royal-gradient text-white px-6 py-3">
                    Subscribe
                    <Crown className="w-4 h-4 ml-2" />
                  </Button>
                </div>
                <p className="text-sm text-gray-500 mt-4">
                  Join 10,000+ crypto royalty getting exclusive updates. Unsubscribe anytime.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="royal-gradient rounded-3xl p-8 lg:p-12 text-center text-white shadow-2xl">
          <Crown className="w-16 h-16 mx-auto mb-8 text-[var(--gold)]" />
          <h2 className="text-4xl mb-6">Ready to Rule the Crypto Kingdom?</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto leading-relaxed">
            Join our exclusive premium community and get access to profitable alpha calls, 
            advanced education, and a supportive royal family dedicated to your success.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              size="lg" 
              className="gold-gradient text-white px-8 py-6 text-lg hover:opacity-90"
              onClick={() => onNavigate('subscription')}
            >
              <Crown className="w-5 h-5 mr-2" />
              Claim Your Crown
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-2 border-white text-white px-8 py-6 text-lg hover:bg-white hover:text-[var(--royal-purple)]"
              onClick={() => onNavigate('about')}
            >
              <Users className="w-5 h-5 mr-2" />
              Learn More
            </Button>
          </div>
        </section>

        {/* Ad Placement */}
        <div className="mt-12">
          <Card className="glass-card border-0 shadow-xl">
            <CardContent className="p-8 text-center">
              <Badge className="mb-4 bg-gray-200 text-gray-600 border-0">Sponsored</Badge>
              <div className="h-24 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 mb-4">
                [AdSense Placement - 728x90 Crypto Tools & Services]
              </div>
              <p className="text-sm text-gray-600">
                Discover premium crypto tools and services recommended by our community.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}