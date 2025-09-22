import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { User, Mail, Calendar, Settings, CreditCard, Crown, Shield, Zap, Edit2, Save, X } from 'lucide-react';
import { AuthState } from '../App';
import { toast } from "sonner@2.0.3";

interface ProfilePageProps {
  authState: AuthState;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  onUpgrade: (plan: 'premium' | 'vip') => void;
}

export function ProfilePage({ authState, onLogout, onNavigate, onUpgrade }: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(authState.user?.name || '');
  const [email, setEmail] = useState(authState.user?.email || '');

  if (!authState.isAuthenticated || !authState.user) {
    return null;
  }

  const { user } = authState;

  const handleSave = () => {
    // In real app, this would update the user profile via API
    toast.success('Profile updated successfully!');
    setIsEditing(false);
  };

  const handleCancel = () => {
    setName(user.name);
    setEmail(user.email);
    setIsEditing(false);
  };

  const getSubscriptionBadge = () => {
    switch (user.subscription) {
      case 'premium':
        return <Badge className="primary-gradient text-black border-0"><Zap className="w-3 h-3 mr-1" />Premium</Badge>;
      case 'vip':
        return <Badge className="warning-gradient text-black border-0"><Crown className="w-3 h-3 mr-1" />VIP</Badge>;
      default:
        return <Badge variant="outline" className="text-gray-400 border-gray-600">Free</Badge>;
    }
  };

  return (
    <div className="min-h-screen pt-16 cyber-gradient">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl text-gradient mb-2 font-bold">Profile Settings</h1>
            <p className="text-gray-400">Manage your account and subscription</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Profile Card */}
            <div className="lg:col-span-2">
              <Card className="glass-card border-[var(--border-color)]">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-white flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Profile Information
                  </CardTitle>
                  {!isEditing ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsEditing(true)}
                      className="border-[var(--cyber-blue)] text-[var(--cyber-blue)]"
                    >
                      <Edit2 className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={handleSave}
                        className="primary-gradient text-black"
                      >
                        <Save className="w-4 h-4 mr-2" />
                        Save
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCancel}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Avatar */}
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-full primary-gradient flex items-center justify-center text-black text-2xl font-bold">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-xl text-white font-semibold">{user.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        {getSubscriptionBadge()}
                        {user.isAdmin && (
                          <Badge className="bg-red-600 text-white border-0">
                            <Shield className="w-3 h-3 mr-1" />
                            Admin
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  <Separator className="bg-[var(--border-color)]" />

                  {/* Form Fields */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-white">Full Name</Label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={!isEditing}
                        className="bg-[var(--surface-bg)] border-[var(--border-color)] text-white disabled:opacity-70"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-white">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={!isEditing}
                        className="bg-[var(--surface-bg)] border-[var(--border-color)] text-white disabled:opacity-70"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-white">Member Since</Label>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Calendar className="w-4 h-4" />
                        {new Date(user.joinDate).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-white">Account Status</Label>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="text-green-400">Active</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Password Section */}
              <Card className="glass-card border-[var(--border-color)] mt-6">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    Security Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button
                    variant="outline"
                    className="border-[var(--border-color)] text-white hover:bg-[var(--surface-bg)]"
                  >
                    Change Password
                  </Button>
                  <p className="text-sm text-gray-400">
                    We recommend changing your password regularly for security.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Subscription Status */}
              <Card className="glass-card border-[var(--border-color)]">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Subscription
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    {getSubscriptionBadge()}
                    <p className="text-gray-400 text-sm mt-2">
                      {user.subscription === 'free' 
                        ? 'Upgrade to access premium features'
                        : 'Thank you for being a premium member!'
                      }
                    </p>
                  </div>

                  {user.subscription === 'free' ? (
                    <div className="space-y-2">
                      <Button
                        onClick={() => onNavigate('subscription')}
                        className="w-full primary-gradient text-black font-semibold"
                      >
                        <Zap className="w-4 h-4 mr-2" />
                        Upgrade to Premium
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => onNavigate('subscription')}
                        className="w-full border-[var(--warning-orange)] text-[var(--warning-orange)] hover:bg-[var(--warning-orange)] hover:text-black"
                      >
                        <Crown className="w-4 h-4 mr-2" />
                        Upgrade to VIP
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Button
                        variant="outline"
                        className="w-full border-[var(--border-color)] text-white hover:bg-[var(--surface-bg)]"
                      >
                        Manage Subscription
                      </Button>
                      <p className="text-xs text-gray-500 text-center">
                        Next billing: {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="glass-card border-[var(--border-color)]">
                <CardHeader>
                  <CardTitle className="text-white">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button
                    variant="ghost"
                    onClick={() => onNavigate('alpha')}
                    className="w-full justify-start text-gray-300 hover:text-white hover:bg-[var(--surface-bg)]"
                  >
                    View Alpha Calls
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => onNavigate('education')}
                    className="w-full justify-start text-gray-300 hover:text-white hover:bg-[var(--surface-bg)]"
                  >
                    Browse Education
                  </Button>
                  {user.isAdmin && (
                    <Button
                      variant="ghost"
                      onClick={() => onNavigate('admin')}
                      className="w-full justify-start text-[var(--cyber-blue)] hover:text-white hover:bg-[var(--surface-bg)]"
                    >
                      Admin Dashboard
                    </Button>
                  )}
                  <Separator className="bg-[var(--border-color)] my-2" />
                  <Button
                    variant="ghost"
                    onClick={onLogout}
                    className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-900/20"
                  >
                    Sign Out
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}