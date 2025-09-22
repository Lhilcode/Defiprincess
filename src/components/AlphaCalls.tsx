import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { TrendingUp, TrendingDown, Clock, DollarSign, Users, Target, Rocket, Search, Filter, Crown, Zap, AlertTriangle, CheckCircle } from 'lucide-react';
import { AuthState } from '../App';
import { AdSenseBlock } from './AdSenseBlock';

interface AlphaCallsProps {
  onNavigate: (page: string) => void;
  authState: AuthState;
  onShowAuth: (show: boolean) => void;
}

export function AlphaCalls({ onNavigate, authState, onShowAuth }: AlphaCallsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('live');

  const mockCalls = [
    {
      id: 1,
      token: 'PEPE',
      fullName: 'Pepe the Frog',
      entry: '$0.00000123',
      current: '$0.00000847',
      change: '+587%',
      status: 'active',
      type: 'moonshot',
      timePosted: '2h ago',
      marketCap: '$2.1M',
      holders: '12.5K',
      isPremium: false,
      riskLevel: 'medium',
      targets: ['$0.000008', '$0.000015', '$0.000025'],
      description: '🐸 PEPE showing massive accumulation. Whales buying heavy. Perfect setup for next leg up!',
      confidence: 95
    },
    {
      id: 2,
      token: 'WOJAK',
      fullName: 'Wojak Coin',
      entry: '$0.0047',
      current: '$0.0031',
      change: '-34%',
      status: 'stopped',
      type: 'swing',
      timePosted: '6h ago',
      marketCap: '$890K',
      holders: '3.2K',
      isPremium: false,
      riskLevel: 'high',
      targets: ['$0.008', '$0.015', '$0.025'],
      description: '😢 Wojak looking weak. Stop loss hit. Market conditions unfavorable.',
      confidence: 45
    },
    {
      id: 3,
      token: 'DOGE2.0',
      fullName: 'Doge 2.0',
      entry: '$0.0000089',
      current: '$0.0000234',
      change: '+163%',
      status: 'target1',
      type: 'moonshot',
      timePosted: '12h ago',
      marketCap: '$5.4M',
      holders: '28.7K',
      isPremium: true,
      riskLevel: 'low',
      targets: ['$0.000025', '$0.000055', '$0.000089'],
      description: '🚀 DOGE2.0 breaking resistance! Target 1 smashed. Next target incoming!',
      confidence: 87
    },
    {
      id: 4,
      token: 'FLOKI',
      fullName: 'Floki Inu',
      entry: '$0.000034',
      current: '$0.000091',
      change: '+167%',
      status: 'target2',
      type: 'hold',
      timePosted: '1d ago',
      marketCap: '$87M',
      holders: '156K',
      isPremium: true,
      riskLevel: 'low',
      targets: ['$0.000078', '$0.000123', '$0.000189'],
      description: '🐕 FLOKI ecosystem expanding. Major announcements coming. Long-term moonshot!',
      confidence: 92
    },
    {
      id: 5,
      token: 'SHIB2',
      fullName: 'Shiba 2.0',
      entry: '$0.0000012',
      current: '$0.0000089',
      change: '+642%',
      status: 'target3',
      type: 'moonshot',
      timePosted: '2d ago',
      marketCap: '$23M',
      holders: '67K',
      isPremium: true,
      riskLevel: 'medium',
      targets: ['$0.000005', '$0.000012', '$0.000025'],
      description: '🌙 SHIB2 MOONING! All targets smashed. Ultimate diamond hands play!',
      confidence: 98
    }
  ];

  const getStatusBadge = (status: string, isPremium: boolean) => {
    const baseClasses = "font-semibold border-0";
    
    if (isPremium && (authState.user?.subscription === 'free' || !authState.isAuthenticated)) {
      return <Badge className={`bg-yellow-600 text-black ${baseClasses}`}><Crown className="w-3 h-3 mr-1" />Premium</Badge>;
    }

    switch (status) {
      case 'active':
        return <Badge className={`dark:success-gradient bg-gradient-to-r from-green-500 to-blue-500 text-black ${baseClasses}`}>🔥 Active</Badge>;
      case 'target1':
        return <Badge className={`dark:primary-gradient bg-gradient-to-r from-pink-500 to-purple-600 text-black ${baseClasses}`}>🎯 Target 1</Badge>;
      case 'target2':
        return <Badge className={`dark:warning-gradient bg-gradient-to-r from-orange-500 to-yellow-500 text-black ${baseClasses}`}>🎯 Target 2</Badge>;
      case 'target3':
        return <Badge className={`bg-gradient-to-r from-yellow-400 to-orange-400 text-black ${baseClasses}`}>🏆 Target 3</Badge>;
      case 'stopped':
        return <Badge variant="destructive" className={baseClasses}>⛔ Stopped</Badge>;
      default:
        return <Badge variant="outline" className="dark:text-gray-400 text-gray-600">Unknown</Badge>;
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case 'low':
        return <Badge className="bg-green-600 text-white border-0 text-xs">Low Risk</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-600 text-black border-0 text-xs">Medium Risk</Badge>;
      case 'high':
        return <Badge className="bg-red-600 text-white border-0 text-xs">High Risk</Badge>;
      default:
        return null;
    }
  };

  const getChangeColor = (change: string) => {
    return change.startsWith('+') 
      ? 'dark:text-[var(--neon-green)] text-green-600' 
      : 'dark:text-[var(--danger-red)] text-red-600';
  };

  const filteredCalls = mockCalls.filter(call =>
    call.token.toLowerCase().includes(searchTerm.toLowerCase()) ||
    call.fullName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeCalls = filteredCalls.filter(call => call.status === 'active');
  const profitableCalls = filteredCalls.filter(call => call.change.startsWith('+'));
  const premiumCalls = filteredCalls.filter(call => call.isPremium);

  const handleCallClick = (call: any) => {
    if (call.isPremium && (authState.user?.subscription === 'free' || !authState.isAuthenticated)) {
      if (!authState.isAuthenticated) {
        onShowAuth(true);
      } else {
        onNavigate('subscription');
      }
    }
  };

  return (
    <div className="min-h-screen pt-16">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl dark:primary-gradient bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
              <Rocket className="w-6 h-6 dark:text-black text-white" />
            </div>
            <div>
              <h1 className="text-4xl dark:text-gradient bg-gradient-to-r from-pink-600 to-purple-700 bg-clip-text text-transparent font-bold">
                Alpha Calls
              </h1>
              <p className="dark:text-gray-400 text-gray-600">Live meme coin signals from our expert traders</p>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 dark:text-gray-400 text-gray-500" />
              <Input
                placeholder="Search meme coins..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 dark:bg-[var(--surface-bg)] dark:border-[var(--border-color)] dark:text-white bg-white border-pink-200 text-gray-900"
              />
            </div>
            <Button variant="outline" className="dark:border-[var(--border-color)] dark:text-gray-300 border-pink-200 text-gray-700">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Active Calls', value: activeCalls.length, icon: TrendingUp, color: 'text-blue-500' },
              { label: 'Profitable', value: profitableCalls.length, icon: Target, color: 'text-green-500' },
              { label: 'Win Rate', value: '87%', icon: CheckCircle, color: 'text-purple-500' },
              { label: 'Avg Gain', value: '+247%', icon: DollarSign, color: 'text-yellow-500' }
            ].map((stat, index) => (
              <Card key={index} className="dark:glass-card dark:border-[var(--border-color)] bg-white border-pink-200">
                <CardContent className="p-4 text-center">
                  <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
                  <div className="text-2xl font-bold dark:text-white text-gray-900">{stat.value}</div>
                  <div className="text-sm dark:text-gray-400 text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="dark:bg-[var(--surface-bg)] bg-pink-50 mb-8">
            <TabsTrigger value="live" className="dark:data-[state=active]:bg-[var(--card-bg)] data-[state=active]:bg-white">
              🔥 Live Calls
            </TabsTrigger>
            <TabsTrigger value="profitable" className="dark:data-[state=active]:bg-[var(--card-bg)] data-[state=active]:bg-white">
              💰 Profitable
            </TabsTrigger>
            <TabsTrigger value="premium" className="dark:data-[state=active]:bg-[var(--card-bg)] data-[state=active]:bg-white">
              👑 Premium
            </TabsTrigger>
          </TabsList>

          <TabsContent value="live" className="space-y-6">
            <div className="grid gap-6">
              {activeCalls.map((call) => (
                <Card 
                  key={call.id} 
                  className={`dark:glass-card dark:border-[var(--border-color)] bg-white border-pink-200 transition-all duration-200 ${
                    call.isPremium && (authState.user?.subscription === 'free' || !authState.isAuthenticated)
                      ? 'cursor-pointer hover:shadow-lg hover:border-yellow-400'
                      : 'hover:shadow-lg dark:hover:border-[var(--cyber-blue)] hover:border-purple-300'
                  }`}
                  onClick={() => handleCallClick(call)}
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">
                          {call.token === 'PEPE' && '🐸'}
                          {call.token === 'WOJAK' && '😢'}
                          {call.token === 'DOGE2.0' && '🐕'}
                          {call.token === 'FLOKI' && '🐕'}
                          {call.token === 'SHIB2' && '🐕'}
                        </div>
                        <div>
                          <CardTitle className="dark:text-white text-gray-900 flex items-center gap-2">
                            {call.token}
                            {getRiskBadge(call.riskLevel)}
                          </CardTitle>
                          <p className="dark:text-gray-400 text-gray-600 text-sm">{call.fullName}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        {getStatusBadge(call.status, call.isPremium)}
                        <div className="text-right">
                          <div className={`text-lg font-bold ${getChangeColor(call.change)}`}>
                            {call.change}
                          </div>
                          <div className="text-xs dark:text-gray-400 text-gray-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {call.timePosted}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {call.isPremium && (authState.user?.subscription === 'free' || !authState.isAuthenticated) ? (
                      <div className="text-center py-8 space-y-4">
                        <Crown className="w-12 h-12 mx-auto text-yellow-500" />
                        <h3 className="text-xl font-semibold dark:text-white text-gray-900">Premium Content</h3>
                        <p className="dark:text-gray-400 text-gray-600">
                          Upgrade to access full call details, entry points, and targets
                        </p>
                        <Button className="dark:primary-gradient bg-gradient-to-r from-pink-500 to-purple-600 dark:text-black text-white font-semibold">
                          <Zap className="w-4 h-4 mr-2" />
                          Upgrade Now
                        </Button>
                      </div>
                    ) : (
                      <>
                        <p className="dark:text-gray-300 text-gray-700">{call.description}</p>
                        
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="dark:text-gray-400 text-gray-600">Entry Price:</span>
                              <span className="dark:text-white text-gray-900 font-mono">{call.entry}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="dark:text-gray-400 text-gray-600">Current Price:</span>
                              <span className="dark:text-white text-gray-900 font-mono">{call.current}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="dark:text-gray-400 text-gray-600">Market Cap:</span>
                              <span className="dark:text-white text-gray-900">{call.marketCap}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="dark:text-gray-400 text-gray-600">Holders:</span>
                              <span className="dark:text-white text-gray-900">{call.holders}</span>
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                            <h4 className="font-semibold dark:text-white text-gray-900">Targets:</h4>
                            {call.targets.map((target, index) => (
                              <div key={index} className="flex justify-between">
                                <span className="dark:text-gray-400 text-gray-600">Target {index + 1}:</span>
                                <span className="dark:text-[var(--cyber-blue)] text-purple-600 font-mono">{target}</span>
                              </div>
                            ))}
                            <div className="flex justify-between pt-2 border-t dark:border-[var(--border-color)] border-pink-200">
                              <span className="dark:text-gray-400 text-gray-600">Confidence:</span>
                              <span className="text-green-500 font-semibold">{call.confidence}%</span>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="profitable" className="space-y-6">
            <div className="grid gap-6">
              {profitableCalls.map((call) => (
                <Card 
                  key={call.id} 
                  className="dark:glass-card dark:border-[var(--border-color)] bg-white border-pink-200 hover:shadow-lg transition-all duration-200"
                  onClick={() => handleCallClick(call)}
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">
                          {call.token === 'PEPE' && '🐸'}
                          {call.token === 'DOGE2.0' && '🐕'}
                          {call.token === 'FLOKI' && '🐕'}
                          {call.token === 'SHIB2' && '🐕'}
                        </div>
                        <div>
                          <CardTitle className="dark:text-white text-gray-900">{call.token}</CardTitle>
                          <p className="dark:text-gray-400 text-gray-600 text-sm">{call.fullName}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-500">{call.change}</div>
                        {getStatusBadge(call.status, call.isPremium)}
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="premium" className="space-y-6">
            {!authState.isAuthenticated || authState.user?.subscription === 'free' ? (
              <Card className="dark:glass-card dark:border-[var(--border-color)] bg-white border-pink-200">
                <CardContent className="text-center py-12 space-y-6">
                  <Crown className="w-16 h-16 mx-auto text-yellow-500" />
                  <h2 className="text-3xl font-bold dark:text-white text-gray-900">Premium Alpha Calls</h2>
                  <p className="dark:text-gray-400 text-gray-600 max-w-2xl mx-auto">
                    Get access to our highest conviction calls, detailed analysis, and early alpha from our pro traders. 
                    Premium members enjoy 92% win rate and average gains of 400%+.
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center">
                    <Button 
                      onClick={() => onNavigate('subscription')}
                      className="dark:primary-gradient bg-gradient-to-r from-pink-500 to-purple-600 dark:text-black text-white px-8 py-3 font-semibold"
                    >
                      <Zap className="w-5 h-5 mr-2" />
                      Upgrade to Premium
                    </Button>
                    {!authState.isAuthenticated && (
                      <Button 
                        variant="outline" 
                        onClick={() => onShowAuth(true)}
                        className="dark:border-[var(--border-color)] dark:text-gray-300 border-pink-200 text-gray-700"
                      >
                        Sign In
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6">
                {premiumCalls.map((call) => (
                  <Card key={call.id} className="dark:glass-card dark:border-[var(--border-color)] bg-white border-pink-200">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="text-2xl">
                            {call.token === 'DOGE2.0' && '🐕'}
                            {call.token === 'FLOKI' && '🐕'}
                            {call.token === 'SHIB2' && '🐕'}
                          </div>
                          <div>
                            <CardTitle className="dark:text-white text-gray-900 flex items-center gap-2">
                              {call.token}
                              <Crown className="w-4 h-4 text-yellow-500" />
                            </CardTitle>
                            <p className="dark:text-gray-400 text-gray-600 text-sm">{call.fullName}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`text-2xl font-bold ${getChangeColor(call.change)}`}>
                            {call.change}
                          </div>
                          {getStatusBadge(call.status, call.isPremium)}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="dark:text-gray-300 text-gray-700 mb-4">{call.description}</p>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="dark:text-gray-400 text-gray-600">Entry:</span>
                            <span className="dark:text-white text-gray-900 font-mono">{call.entry}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="dark:text-gray-400 text-gray-600">Current:</span>
                            <span className="dark:text-white text-gray-900 font-mono">{call.current}</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="dark:text-gray-400 text-gray-600">Next Target:</span>
                            <span className="dark:text-[var(--cyber-blue)] text-purple-600 font-mono">{call.targets[0]}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="dark:text-gray-400 text-gray-600">Confidence:</span>
                            <span className="text-green-500 font-semibold">{call.confidence}%</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* AdSense Placement */}
        <div className="mt-12">
          <AdSenseBlock size="rectangle" title="Recommended Trading Tools" />
        </div>

        {/* CTA Section */}
        {(!authState.isAuthenticated || authState.user?.subscription === 'free') && (
          <Card className="dark:primary-gradient bg-gradient-to-r from-pink-500 to-purple-600 mt-8">
            <CardContent className="text-center py-12">
              <Rocket className="w-16 h-16 mx-auto mb-6 dark:text-black text-white" />
              <h2 className="text-3xl font-bold dark:text-black text-white mb-4">
                Don't Miss the Next 100x Moonshot!
              </h2>
              <p className="dark:text-black/80 text-white/90 mb-8 max-w-2xl mx-auto">
                Join our premium community and get access to all alpha calls, detailed analysis, 
                and direct access to our expert traders.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button 
                  onClick={() => onNavigate('subscription')}
                  className="dark:bg-black dark:text-[var(--cyber-blue)] bg-white text-purple-600 px-8 py-3 font-semibold"
                >
                  <Crown className="w-5 h-5 mr-2" />
                  Get Premium Access
                </Button>
                {!authState.isAuthenticated && (
                  <Button 
                    variant="outline" 
                    onClick={() => onShowAuth(true)}
                    className="dark:border-black dark:text-black dark:hover:bg-black dark:hover:text-white border-white text-white hover:bg-white hover:text-purple-600"
                  >
                    Sign Up Free
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}