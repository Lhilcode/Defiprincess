import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { Eye, EyeOff, Mail, Lock, User, ArrowLeft, Loader2, Zap } from 'lucide-react';
import { toast } from "sonner@2.0.3";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'login' | 'register' | 'forgot';
  onModeChange: (mode: 'login' | 'register' | 'forgot') => void;
  onLogin: (emailOrUsername: string, password: string) => Promise<void>;
  onRegister: (email: string, password: string, name: string) => Promise<void>;
  loading: boolean;
}

export function AuthModal({ 
  isOpen, 
  onClose, 
  mode, 
  onModeChange, 
  onLogin, 
  onRegister, 
  loading 
}: AuthModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [resetEmailSent, setResetEmailSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (mode === 'forgot') {
      if (!email) {
        toast.error('Please enter your email address');
        return;
      }
      // Simulate password reset
      setTimeout(() => {
        setResetEmailSent(true);
        toast.success('Password reset link sent to your email!');
      }, 1000);
      return;
    }

    if (!email || !password) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (mode === 'register' && !name) {
      toast.error('Please enter your name');
      return;
    }

    try {
      if (mode === 'login') {
        await onLogin(email, password);
        toast.success('Welcome back!');
      } else {
        await onRegister(email, password, name);
        toast.success('Account created successfully!');
      }
      
      // Reset form
      setEmail('');
      setPassword('');
      setName('');
    } catch (error) {
      toast.error('Authentication failed. Please try again.');
    }
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setName('');
    setResetEmailSent(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="glass-card border-0 max-w-md mx-auto">
        <DialogHeader className="text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl primary-gradient flex items-center justify-center">
            <Zap className="w-6 h-6 text-primary-foreground" />
          </div>
          <DialogTitle className="text-2xl text-gradient">
            {mode === 'login' && 'Welcome Back'}
            {mode === 'register' && 'Join the Community'}
            {mode === 'forgot' && 'Reset Password'}
          </DialogTitle>
        </DialogHeader>

        {mode === 'forgot' && resetEmailSent ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full success-gradient flex items-center justify-center">
              <Mail className="w-8 h-8 text-black" />
            </div>
            <h3 className="text-xl mb-2 text-white">Check Your Email</h3>
            <p className="text-gray-400 mb-6">
              We've sent a password reset link to <strong>{email}</strong>
            </p>
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                onClick={() => {
                  setResetEmailSent(false);
                  onModeChange('login');
                }}
                className="flex-1"
              >
                Back to Login
              </Button>
              <Button onClick={handleClose} className="flex-1 primary-gradient text-black">
                Close
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {mode === 'register' && (
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-10 bg-input border-border text-foreground"
                    required
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">
                {mode === 'login' ? 'Email or Username' : 'Email'}
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="email"
                  type={mode === 'login' ? 'text' : 'email'}
                  placeholder={mode === 'login' ? 'Enter email or username (use "admin" for admin access)' : 'Enter your email'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-input border-border text-foreground"
                  required
                />
              </div>
            </div>

            {mode !== 'forgot' && (
              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 bg-input border-border text-foreground"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full primary-gradient text-primary-foreground font-semibold py-6"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <>
                  {mode === 'login' && 'Sign In'}
                  {mode === 'register' && 'Create Account'}
                  {mode === 'forgot' && 'Send Reset Link'}
                </>
              )}
            </Button>

            {mode !== 'forgot' && (
              <>
                <Separator className="bg-border" />
                
                <div className="text-center space-y-3">
                  {mode === 'login' ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onModeChange('forgot')}
                        className="text-primary hover:underline"
                      >
                        Forgot your password?
                      </button>
                      <p className="text-muted-foreground">
                        Don't have an account?{' '}
                        <button
                          type="button"
                          onClick={() => onModeChange('register')}
                          className="text-primary hover:underline font-medium"
                        >
                          Sign up
                        </button>
                      </p>
                    </>
                  ) : (
                    <p className="text-muted-foreground">
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => onModeChange('login')}
                        className="text-primary hover:underline font-medium"
                      >
                        Sign in
                      </button>
                    </p>
                  )}
                </div>
              </>
            )}

            {mode === 'forgot' && (
              <Button
                type="button"
                variant="ghost"
                onClick={() => onModeChange('login')}
                className="w-full text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Login
              </Button>
            )}
          </form>
        )}

        {/* Demo credentials notice */}
        {mode === 'login' && (
          <div className="mt-4 p-3 rounded-lg bg-secondary border border-border">
            <p className="text-sm text-muted-foreground text-center">
              <strong>Demo:</strong> Use username "admin" for admin access, or any email for user access
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}