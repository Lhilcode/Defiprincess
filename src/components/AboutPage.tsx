import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Crown, TrendingUp, Users, Award, BookOpen, Heart, Star, MessageSquare } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const achievements = [
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "87% Win Rate",
      description: "Consistent profitable alpha calls"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "5,000+ Members",
      description: "Growing crypto royal family"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "$2M+ Generated",
      description: "Total profits for community"
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "200+ Guides",
      description: "Educational content created"
    }
  ];

  const timeline = [
    {
      year: "2019",
      title: "The Journey Begins",
      description: "Started with $500 and a dream to democratize crypto education"
    },
    {
      year: "2021",
      title: "First Community",
      description: "Launched Telegram group with 100 passionate crypto enthusiasts"
    },
    {
      year: "2022",
      title: "Alpha Success",
      description: "Achieved first 100x call with SOL, establishing reputation"
    },
    {
      year: "2023",
      title: "Educational Platform",
      description: "Created comprehensive educational hub for all skill levels"
    },
    {
      year: "2024",
      title: "Premium Launch",
      description: "Launched premium tiers serving over 5,000 members"
    },
    {
      year: "2025",
      title: "Crypto Royalty",
      description: "Established as leading voice in crypto education and alpha calls"
    }
  ];

  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Community First",
      description: "Every decision is made with our royal family in mind. We succeed together or not at all."
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Transparency",
      description: "Complete transparency in all calls, results, and strategies. No hidden agendas."
    },
    {
      icon: <Crown className="w-8 h-8" />,
      title: "Excellence",
      description: "Striving for perfection in every piece of content and market analysis we deliver."
    }
  ];

  return (
    <div className="min-h-screen luxury-gradient pt-20 pb-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <section className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <Crown className="w-8 h-8 text-[var(--gold)]" />
                <Badge className="royal-gradient text-white border-0 px-4 py-1.5">
                  Crypto Princess
                </Badge>
              </div>
              
              <h1 className="text-5xl lg:text-6xl text-gradient leading-tight">
                Meet Your
                <br />
                <span className="text-[var(--gold)]">Crypto Queen</span>
              </h1>
              
              <p className="text-xl text-gray-700 leading-relaxed">
                From a broke college student to crypto royalty, I've built a kingdom dedicated 
                to empowering others through education and profitable market insights. 
                My mission? To crown every member of our community with financial freedom.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  className="royal-gradient text-white px-8 py-6 text-lg hover:opacity-90"
                  onClick={() => onNavigate('subscription')}
                >
                  <Crown className="w-5 h-5 mr-2" />
                  Join My Kingdom
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-2 border-[var(--royal-purple)] text-[var(--royal-purple)] px-8 py-6 text-lg hover:bg-[var(--royal-purple)] hover:text-white"
                  onClick={() => onNavigate('alpha')}
                >
                  <MessageSquare className="w-5 h-5 mr-2" />
                  View My Results
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="glass-card rounded-3xl p-1 shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1638719802048-a6032d33c5e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwbHV4dXJ5JTIwd29tYW4lMjBjcnlwdG8lMjB0cmFkaW5nfGVufDF8fHx8MTc1ODU2OTk3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Defiprincess"
                  className="w-full h-96 object-cover rounded-3xl"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 glass-card rounded-2xl p-4 shadow-xl">
                <div className="text-center">
                  <div className="text-2xl text-[var(--gold)] mb-1">6 Years</div>
                  <div className="text-sm text-gray-600">In Crypto</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-gradient mb-4">Royal Achievements</h2>
            <p className="text-xl text-gray-600">
              Building a legacy of success in the crypto kingdom
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className="glass-card border-0 shadow-xl text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full royal-gradient flex items-center justify-center text-white">
                    {achievement.icon}
                  </div>
                  <h3 className="text-2xl text-[var(--gold)] mb-2">{achievement.title}</h3>
                  <p className="text-gray-600">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* My Story */}
        <section className="mb-20">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl text-gradient mb-4">My Royal Journey</h2>
              <p className="text-xl text-gray-600">
                From humble beginnings to crypto royalty
              </p>
            </div>

            <Card className="glass-card border-0 shadow-xl mb-12">
              <CardContent className="p-8 lg:p-12">
                <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                  <p>
                    My journey into crypto began in 2019 when I was a struggling college student 
                    with just $500 to my name. Like many, I was skeptical but curious about this 
                    revolutionary technology that promised financial freedom.
                  </p>
                  <p>
                    After countless hours of research, failed trades, and hard-learned lessons, 
                    I discovered that success in crypto wasn't about luck—it was about education, 
                    community, and disciplined strategy. By 2021, I had not only transformed my 
                    own financial situation but felt called to help others do the same.
                  </p>
                  <p>
                    What started as sharing insights with friends grew into a passionate community 
                    of crypto enthusiasts. Today, Defiprincess.fun represents everything I believe 
                    in: empowering others through education, maintaining transparency in all market 
                    calls, and building a supportive royal family that lifts each other up.
                  </p>
                  <p>
                    My greatest achievement isn't my own portfolio—it's seeing members of our 
                    community achieve their financial goals and find confidence in their crypto journey. 
                    Every profitable call, every educational breakthrough, every success story 
                    validates our mission to democratize crypto success.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Timeline */}
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full royal-gradient"></div>
                    {index < timeline.length - 1 && (
                      <div className="w-0.5 h-16 bg-gradient-to-b from-[var(--royal-purple)] to-transparent mt-2"></div>
                    )}
                  </div>
                  <Card className="glass-card border-0 shadow-lg flex-1">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4 mb-3">
                        <Badge className="gold-gradient text-white border-0">{item.year}</Badge>
                        <h3 className="text-xl text-[var(--royal-purple)]">{item.title}</h3>
                      </div>
                      <p className="text-gray-600">{item.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-gradient mb-4">Royal Values</h2>
            <p className="text-xl text-gray-600">
              The principles that guide our crypto kingdom
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="glass-card border-0 shadow-xl text-center">
                <CardContent className="p-8">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full royal-gradient flex items-center justify-center text-white">
                    {value.icon}
                  </div>
                  <h3 className="text-2xl text-[var(--royal-purple)] mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="royal-gradient rounded-3xl p-8 lg:p-12 text-center text-white shadow-2xl">
          <Crown className="w-16 h-16 mx-auto mb-8 text-[var(--gold)]" />
          <h2 className="text-4xl mb-6">Ready to Begin Your Royal Journey?</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto leading-relaxed">
            Join thousands of successful crypto traders who've transformed their financial future 
            with our premium education and alpha calls. Your crown awaits.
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
              onClick={() => onNavigate('education')}
            >
              <BookOpen className="w-5 h-5 mr-2" />
              Start Learning
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}