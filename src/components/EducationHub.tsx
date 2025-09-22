import { useState } from 'react';
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { BookOpen, Play, Clock, Star, Search, Filter, Crown, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface EducationHubProps {
  onNavigate: (page: string) => void;
}

export function EducationHub({ onNavigate }: EducationHubProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Content' },
    { id: 'beginner', label: 'Beginner' },
    { id: 'intermediate', label: 'Intermediate' },
    { id: 'advanced', label: 'Advanced' },
    { id: 'defi', label: 'DeFi' },
    { id: 'trading', label: 'Trading' },
    { id: 'nft', label: 'NFTs' }
  ];

  const educationalContent = [
    {
      id: 1,
      title: "Cryptocurrency Fundamentals: Your Royal Introduction",
      description: "Master the basics of blockchain, Bitcoin, and digital assets with our comprehensive beginner's guide.",
      category: 'beginner',
      type: 'article',
      duration: '15 min read',
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1631864032976-cef7f00fea43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlwdG9jdXJyZW5jeSUyMGVkdWNhdGlvbiUyMGJsb2NrY2hhaW58ZW58MXx8fHwxNzU4NTY5OTczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      isPremium: false
    },
    {
      id: 2,
      title: "DeFi Yield Farming: Advanced Strategies for Royalty",
      description: "Unlock premium yield farming techniques and learn to maximize your DeFi returns like a true crypto princess.",
      category: 'defi',
      type: 'video',
      duration: '45 min',
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1696453423411-3fc7847a9611?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBlbGVnYW50JTIwb2ZmaWNlJTIwd29ya3NwYWNlJTIwZmVtaW5pbmV8ZW58MXx8fHwxNzU4NTY5OTcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      isPremium: true
    },
    {
      id: 3,
      title: "Technical Analysis Mastery: Chart Patterns for Queens",
      description: "Decode market movements with advanced technical analysis techniques used by professional traders.",
      category: 'trading',
      type: 'course',
      duration: '2 hours',
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1568107541751-b3f466a63827?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwaW5rJTIwZmVtaW5pbmUlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU4NTY5OTczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      isPremium: true
    },
    {
      id: 4,
      title: "NFT Investment Strategy: Collecting Digital Treasures",
      description: "Learn how to identify valuable NFT projects and build a profitable digital art collection.",
      category: 'nft',
      type: 'article',
      duration: '20 min read',
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1737816473126-192c432b7e71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb3lhbCUyMGNyb3duJTIwcHJpbmNlc3MlMjBsdXh1cnklMjBnb2xkfGVufDF8fHx8MTc1ODU2OTk3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      isPremium: false
    },
    {
      id: 5,
      title: "Risk Management: Protecting Your Royal Treasury",
      description: "Essential risk management strategies to protect and grow your crypto portfolio safely.",
      category: 'intermediate',
      type: 'video',
      duration: '30 min',
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1638719802048-a6032d33c5e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwbHV4dXJ5JTIwd29tYW4lMjBjcnlwdG8lMjB0cmFkaW5nfGVufDF8fHx8MTc1ODU2OTk3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      isPremium: true
    },
    {
      id: 6,
      title: "Altcoin Research: Finding Hidden Gems",
      description: "Master the art of altcoin research and discover the next 100x opportunities before the crowd.",
      category: 'advanced',
      type: 'course',
      duration: '1.5 hours',
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1696453423411-3fc7847a9611?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBlbGVnYW50JTIwb2ZmaWNlJTIwd29ya3NwYWNlJTIwZmVtaW5pbmV8ZW58MXx8fHwxNzU4NTY5OTcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      isPremium: true
    }
  ];

  const filteredContent = educationalContent.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play className="w-4 h-4" />;
      case 'course': return <BookOpen className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen luxury-gradient pt-20 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <BookOpen className="w-8 h-8 text-[var(--gold)]" />
            <Crown className="w-6 h-6 text-[var(--royal-purple)]" />
          </div>
          <h1 className="text-5xl text-gradient mb-4">Royal Education Hub</h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Elevate your crypto knowledge with premium educational content crafted for crypto royalty.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="glass-card border-0 shadow-xl rounded-2xl p-6 mb-12">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search courses, articles, and videos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-0 bg-white/50"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  className={
                    selectedCategory === category.id
                      ? "royal-gradient text-white border-0"
                      : "border-[var(--royal-purple)] text-[var(--royal-purple)] hover:bg-[var(--royal-purple)] hover:text-white"
                  }
                >
                  <Filter className="w-4 h-4 mr-2" />
                  {category.label}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredContent.map((item) => (
            <Card key={item.id} className="glass-card border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group overflow-hidden">
              <div className="relative">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge className={`${item.isPremium ? 'gold-gradient' : 'bg-white/90'} ${item.isPremium ? 'text-white' : 'text-gray-700'} border-0`}>
                    {item.isPremium ? (
                      <>
                        <Crown className="w-3 h-3 mr-1" />
                        Premium
                      </>
                    ) : (
                      'Free'
                    )}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge className="bg-white/90 text-gray-700 border-0">
                    {getTypeIcon(item.type)}
                    <span className="ml-1 capitalize">{item.type}</span>
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl mb-3 text-[var(--royal-purple)] group-hover:text-[var(--gold)] transition-colors">{item.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{item.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    {item.duration}
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-[var(--gold)] fill-current" />
                    <span className="text-sm">{item.rating}</span>
                  </div>
                </div>
                
                <Button 
                  className={`w-full ${item.isPremium ? 'royal-gradient' : 'bg-[var(--lavender)] text-[var(--royal-purple)]'} text-white hover:opacity-90`}
                  onClick={() => item.isPremium ? onNavigate('subscription') : null}
                >
                  {item.isPremium ? (
                    <>
                      <Crown className="w-4 h-4 mr-2" />
                      Unlock Premium
                    </>
                  ) : (
                    <>
                      <BookOpen className="w-4 h-4 mr-2" />
                      Read Now
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Premium CTA */}
        <div className="royal-gradient rounded-3xl p-8 text-center text-white shadow-2xl">
          <Crown className="w-12 h-12 mx-auto mb-6 text-[var(--gold)]" />
          <h2 className="text-3xl mb-4">Unlock All Premium Content</h2>
          <p className="text-xl mb-6 text-white/90 max-w-2xl mx-auto">
            Get unlimited access to exclusive courses, advanced strategies, and premium content 
            designed to accelerate your crypto journey.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              size="lg" 
              className="gold-gradient text-white px-8 py-6 text-lg hover:opacity-90"
              onClick={() => onNavigate('subscription')}
            >
              <Crown className="w-5 h-5 mr-2" />
              Join Premium
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-2 border-white text-white px-8 py-6 text-lg hover:bg-white hover:text-[var(--royal-purple)]"
              onClick={() => onNavigate('alpha')}
            >
              <TrendingUp className="w-5 h-5 mr-2" />
              View Alpha Calls
            </Button>
          </div>
        </div>

        {/* Ad Placement */}
        <div className="mt-12">
          <Card className="glass-card border-0 shadow-xl">
            <CardContent className="p-8 text-center">
              <Badge className="mb-4 bg-gray-200 text-gray-600 border-0">Sponsored</Badge>
              <div className="h-24 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 mb-4">
                [AdSense Placement - 728x90 Educational Tools]
              </div>
              <p className="text-sm text-gray-600">
                Discover premium educational tools and platforms recommended by crypto experts.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}