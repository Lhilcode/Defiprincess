import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { 
  Users, TrendingUp, DollarSign, Mail, Plus, Edit, Trash2, 
  BarChart3, Shield, Settings, Rocket, Crown, Eye, Send,
  Target, AlertTriangle, CheckCircle
} from 'lucide-react';
import { AuthState } from '../App';
import { AdSenseBlock } from './AdSenseBlock';
import { toast } from "sonner@2.0.3";

interface AdminDashboardProps {
  authState: AuthState;
  onNavigate: (page: string) => void;
}

export function AdminDashboard({ authState, onNavigate }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [newCall, setNewCall] = useState({
    token: '',
    fullName: '',
    entry: '',
    targets: ['', '', ''],
    description: '',
    riskLevel: 'medium',
    confidence: 80,
    isPremium: false
  });
  const [emailBlast, setEmailBlast] = useState({
    subject: '',
    content: '',
    audience: 'all'
  });

  // Mock data
  const analytics = {
    totalUsers: 5247,
    premiumUsers: 1203,
    monthlyRevenue: 120300,
    activeCalls: 12,
    winRate: 87,
    avgGain: 247
  };

  const recentCalls = [
    {
      id: 1,
      token: 'PEPE',
      entry: '$0.00000123',
      current: '$0.00000847',
      change: '+587%',
      status: 'active',
      isPremium: false,
      dateAdded: '2h ago'
    },
    {
      id: 2,
      token: 'DOGE2.0',
      entry: '$0.0000089',
      current: '$0.0000234',
      change: '+163%',
      status: 'target1',
      isPremium: true,
      dateAdded: '12h ago'
    }
  ];

  const users = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      subscription: 'premium',
      joinDate: '2024-01-15',
      lastActive: '2h ago'
    },
    {
      id: 2,
      name: 'Sarah Smith',
      email: 'sarah@example.com',
      subscription: 'free',
      joinDate: '2024-02-10',
      lastActive: '1d ago'
    }
  ];

  const handleAddCall = () => {
    // Mock adding call
    toast.success('Alpha call added successfully!');
    setNewCall({
      token: '',
      fullName: '',
      entry: '',
      targets: ['', '', ''],
      description: '',
      riskLevel: 'medium',
      confidence: 80,
      isPremium: false
    });
  };

  const handleSendEmail = () => {
    // Mock email sending
    toast.success(`Email blast sent to ${emailBlast.audience} users!`);
    setEmailBlast({
      subject: '',
      content: '',
      audience: 'all'
    });
  };

  if (!authState.isAuthenticated || !authState.user?.isAdmin) {
    return (
      <div className="min-h-screen pt-16 bg-background flex items-center justify-center">
        <Card className="glass-card border-border max-w-md">
          <CardContent className="p-8 text-center">
            <Shield className="w-16 h-16 mx-auto mb-4 text-destructive" />
            <h2 className="text-2xl font-bold text-foreground mb-2">Access Denied</h2>
            <p className="text-muted-foreground mb-6">
              You need admin privileges to access this page.
            </p>
            <Button onClick={() => onNavigate('home')} className="primary-gradient text-primary-foreground">
              Go Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-red-600 flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl text-gradient font-bold">Admin Dashboard</h1>
              <p className="text-muted-foreground">Manage your platform and community</p>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 lg:w-auto lg:grid-cols-none lg:flex mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="calls">Alpha Calls</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="email">Email Blast</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            {/* Analytics Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { label: 'Total Users', value: analytics.totalUsers.toLocaleString(), icon: Users, color: 'text-blue-500' },
                { label: 'Premium Users', value: analytics.premiumUsers.toLocaleString(), icon: Crown, color: 'text-yellow-500' },
                { label: 'Monthly Revenue', value: `$${analytics.monthlyRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-green-500' },
                { label: 'Active Calls', value: analytics.activeCalls, icon: TrendingUp, color: 'text-purple-500' },
                { label: 'Win Rate', value: `${analytics.winRate}%`, icon: Target, color: 'text-emerald-500' },
                { label: 'Avg Gain', value: `${analytics.avgGain}%`, icon: Rocket, color: 'text-orange-500' }
              ].map((stat, index) => (
                <Card key={index} className="glass-card border-border">
                  <CardContent className="p-4 text-center">
                    <stat.icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="glass-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Recent Alpha Calls</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentCalls.map((call) => (
                      <div key={call.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/20">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-foreground">{call.token}</span>
                            {call.isPremium && <Crown className="w-4 h-4 text-yellow-500" />}
                          </div>
                          <div className="text-sm text-muted-foreground">{call.dateAdded}</div>
                        </div>
                        <div className="text-right">
                          <div className={`font-bold ${call.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                            {call.change}
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {call.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button 
                    onClick={() => setActiveTab('calls')} 
                    className="w-full justify-start primary-gradient text-primary-foreground"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Alpha Call
                  </Button>
                  <Button 
                    onClick={() => setActiveTab('email')} 
                    variant="outline" 
                    className="w-full justify-start border-border text-foreground"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Send Email Blast
                  </Button>
                  <Button 
                    onClick={() => setActiveTab('users')} 
                    variant="outline" 
                    className="w-full justify-start border-border text-foreground"
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Manage Users
                  </Button>
                  <Button 
                    onClick={() => onNavigate('alpha')} 
                    variant="outline" 
                    className="w-full justify-start border-border text-foreground"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Live Site
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* AdSense Demo */}
            <Card className="glass-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">AdSense Revenue Demo</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="font-semibold mb-4 text-foreground">Ad Performance</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Daily Impressions:</span>
                        <span className="font-semibold text-foreground">47,250</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Click-through Rate:</span>
                        <span className="font-semibold text-foreground">2.3%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Daily Revenue:</span>
                        <span className="font-semibold text-green-600">$342.50</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Monthly Est.:</span>
                        <span className="font-semibold text-green-600">$10,275</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-4 text-foreground">Ad Placements</h3>
                    <AdSenseBlock size="rectangle" title="Demo Ad Unit" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Alpha Calls Tab */}
          <TabsContent value="calls" className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Add New Call */}
              <Card className="glass-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Add New Alpha Call
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-foreground">Token Symbol</Label>
                      <Input
                        placeholder="e.g., PEPE"
                        value={newCall.token}
                        onChange={(e) => setNewCall(prev => ({ ...prev, token: e.target.value }))}
                        className="bg-input border-border text-foreground"
                      />
                    </div>
                    <div>
                      <Label className="text-foreground">Full Name</Label>
                      <Input
                        placeholder="e.g., Pepe the Frog"
                        value={newCall.fullName}
                        onChange={(e) => setNewCall(prev => ({ ...prev, fullName: e.target.value }))}
                        className="bg-input border-border text-foreground"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-foreground">Entry Price</Label>
                    <Input
                      placeholder="e.g., $0.00000123"
                      value={newCall.entry}
                      onChange={(e) => setNewCall(prev => ({ ...prev, entry: e.target.value }))}
                      className="bg-input border-border text-foreground"
                    />
                  </div>

                  <div>
                    <Label className="text-foreground">Targets</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {newCall.targets.map((target, index) => (
                        <Input
                          key={index}
                          placeholder={`Target ${index + 1}`}
                          value={target}
                          onChange={(e) => setNewCall(prev => ({
                            ...prev,
                            targets: prev.targets.map((t, i) => i === index ? e.target.value : t)
                          }))}
                          className="bg-input border-border text-foreground"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-foreground">Risk Level</Label>
                      <Select 
                        value={newCall.riskLevel} 
                        onValueChange={(value) => setNewCall(prev => ({ ...prev, riskLevel: value }))}
                      >
                        <SelectTrigger className="bg-input border-border text-foreground">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low Risk</SelectItem>
                          <SelectItem value="medium">Medium Risk</SelectItem>
                          <SelectItem value="high">High Risk</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-foreground">Confidence %</Label>
                      <Input
                        type="number"
                        min="1"
                        max="100"
                        value={newCall.confidence}
                        onChange={(e) => setNewCall(prev => ({ ...prev, confidence: parseInt(e.target.value) }))}
                        className="bg-input border-border text-foreground"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-foreground">Description</Label>
                    <Textarea
                      placeholder="Detailed analysis and reasoning..."
                      value={newCall.description}
                      onChange={(e) => setNewCall(prev => ({ ...prev, description: e.target.value }))}
                      className="bg-input border-border text-foreground min-h-[100px]"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="premium"
                      checked={newCall.isPremium}
                      onChange={(e) => setNewCall(prev => ({ ...prev, isPremium: e.target.checked }))}
                      className="rounded"
                    />
                    <Label htmlFor="premium" className="text-foreground">Premium Only Call</Label>
                  </div>

                  <Button onClick={handleAddCall} className="w-full primary-gradient text-primary-foreground">
                    <Rocket className="w-4 h-4 mr-2" />
                    Publish Alpha Call
                  </Button>
                </CardContent>
              </Card>

              {/* Manage Existing Calls */}
              <Card className="glass-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Active Calls</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentCalls.map((call) => (
                      <div key={call.id} className="p-4 rounded-lg bg-secondary/20 border border-border">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-foreground">{call.token}</span>
                            {call.isPremium && <Crown className="w-4 h-4 text-yellow-500" />}
                            <Badge variant="outline" className="text-xs">
                              {call.status}
                            </Badge>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="border-border">
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button size="sm" variant="outline" className="border-border text-destructive">
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Entry: {call.entry} | Current: {call.current} | Change: {call.change}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-8">
            <Card className="glass-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">User Management</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-foreground">Name</TableHead>
                      <TableHead className="text-foreground">Email</TableHead>
                      <TableHead className="text-foreground">Subscription</TableHead>
                      <TableHead className="text-foreground">Join Date</TableHead>
                      <TableHead className="text-foreground">Last Active</TableHead>
                      <TableHead className="text-foreground">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="text-foreground font-medium">{user.name}</TableCell>
                        <TableCell className="text-muted-foreground">{user.email}</TableCell>
                        <TableCell>
                          <Badge className={user.subscription === 'premium' ? 'primary-gradient text-primary-foreground' : 'bg-secondary text-foreground'}>
                            {user.subscription}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{user.joinDate}</TableCell>
                        <TableCell className="text-muted-foreground">{user.lastActive}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="border-border">
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button size="sm" variant="outline" className="border-border text-destructive">
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Email Blast Tab */}
          <TabsContent value="email" className="space-y-8">
            <Card className="glass-card border-border max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Email Blast Creator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-foreground">Audience</Label>
                  <Select value={emailBlast.audience} onValueChange={(value) => setEmailBlast(prev => ({ ...prev, audience: value }))}>
                    <SelectTrigger className="bg-input border-border text-foreground">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Users (5,247)</SelectItem>
                      <SelectItem value="premium">Premium Only (1,203)</SelectItem>
                      <SelectItem value="free">Free Users (4,044)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-foreground">Subject Line</Label>
                  <Input
                    placeholder="🚀 New 100x Alpha Alert Inside!"
                    value={emailBlast.subject}
                    onChange={(e) => setEmailBlast(prev => ({ ...prev, subject: e.target.value }))}
                    className="bg-input border-border text-foreground"
                  />
                </div>

                <div>
                  <Label className="text-foreground">Email Content</Label>
                  <Textarea
                    placeholder="Write your email content here..."
                    value={emailBlast.content}
                    onChange={(e) => setEmailBlast(prev => ({ ...prev, content: e.target.value }))}
                    className="bg-input border-border text-foreground min-h-[200px]"
                  />
                </div>

                <div className="flex gap-4">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="border-border text-foreground">
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="glass-card border-border max-w-2xl">
                      <DialogHeader>
                        <DialogTitle className="text-foreground">Email Preview</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="p-4 bg-secondary/20 rounded-lg">
                          <div className="font-semibold text-foreground mb-2">Subject: {emailBlast.subject}</div>
                          <div className="text-sm text-muted-foreground mb-4">To: {emailBlast.audience} users</div>
                          <div className="whitespace-pre-wrap text-foreground">{emailBlast.content}</div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <Button onClick={handleSendEmail} className="primary-gradient text-primary-foreground">
                    <Send className="w-4 h-4 mr-2" />
                    Send Email Blast
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Content Tab */}
          <TabsContent value="content" className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="glass-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Educational Content</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full justify-start" variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Course
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Existing Content
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Content Analytics
                  </Button>
                </CardContent>
              </Card>

              <Card className="glass-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Website Management</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full justify-start" variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    Site Settings
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Eye className="w-4 h-4 mr-2" />
                    Preview Changes
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Shield className="w-4 h-4 mr-2" />
                    Security Settings
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-8">
            <Card className="glass-card border-border max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="text-foreground">Platform Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-foreground">Premium Subscription Price</Label>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">$</span>
                    <Input
                      type="number"
                      value="100"
                      className="bg-input border-border text-foreground"
                      readOnly
                    />
                    <span className="text-muted-foreground">/ month</span>
                  </div>
                </div>

                <div>
                  <Label className="text-foreground">Site Maintenance Mode</Label>
                  <div className="flex items-center gap-2 mt-2">
                    <input type="checkbox" id="maintenance" className="rounded" />
                    <Label htmlFor="maintenance" className="text-muted-foreground">Enable maintenance mode</Label>
                  </div>
                </div>

                <div>
                  <Label className="text-foreground">AdSense Settings</Label>
                  <div className="space-y-2 mt-2">
                    <Input placeholder="AdSense Publisher ID" className="bg-input border-border text-foreground" />
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="ads" className="rounded" defaultChecked />
                      <Label htmlFor="ads" className="text-muted-foreground">Enable AdSense ads</Label>
                    </div>
                  </div>
                </div>

                <Button className="w-full primary-gradient text-primary-foreground">
                  Save Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}