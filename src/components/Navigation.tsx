import { useState } from 'react';
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Home, BookOpen, TrendingUp, User, Link, Zap, Menu, X, Settings, LogOut, Sun, Moon, Crown, Shield } from 'lucide-react';
import { AuthState } from '../App';
import logoImage from 'figma:asset/1d0867ccd5cc0bcb85518dfe6df1d98830f5d068.png';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  authState: AuthState;
  onShowAuth: (show: boolean) => void;
  onLogout: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export function Navigation({ 
  currentPage, 
  onNavigate, 
  authState, 
  onShowAuth, 
  onLogout,
  isDarkMode,
  onToggleTheme 
}: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'education', label: 'Learn', icon: BookOpen },
    { id: 'alpha', label: 'Alpha', icon: TrendingUp },
    { id: 'about', label: 'About', icon: User },
    { id: 'links', label: 'Connect', icon: Link },
  ];

  const handleNavigation = (page: string) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass-card border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => handleNavigation('home')}
          >
            <img 
              src={logoImage} 
              alt="DeFi Princess" 
              className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all"
            />
            <span className="text-xl font-bold text-gradient">
              DeFiPrincess.fun
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    currentPage === item.id
                      ? 'primary-gradient text-primary-foreground shadow-lg'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
            
            {/* Premium Button */}
            <Button
              onClick={() => handleNavigation('subscription')}
              className="ml-2 primary-gradient text-primary-foreground hover:opacity-90 font-semibold"
            >
              <Zap className="w-4 h-4 mr-2" />
              Premium
            </Button>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleTheme}
              className="text-muted-foreground hover:text-foreground"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>

            {/* Auth Section */}
            {authState.isAuthenticated && authState.user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="primary-gradient text-primary-foreground font-semibold">
                        {authState.user.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    {authState.user.subscription === 'premium' && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-yellow-500 flex items-center justify-center">
                        <Crown className="w-2.5 h-2.5 text-yellow-900" />
                      </div>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 glass-card border-border" align="end">
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      <p className="font-medium text-foreground">
                        {authState.user.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {authState.user.email}
                      </p>
                      <div className="flex gap-1 mt-1">
                        {authState.user.subscription === 'premium' && (
                          <Badge className="text-xs primary-gradient text-primary-foreground border-0">
                            <Crown className="w-2 h-2 mr-1" />Premium
                          </Badge>
                        )}
                        {authState.user.isAdmin && (
                          <Badge className="text-xs bg-red-600 text-white border-0">
                            <Shield className="w-2 h-2 mr-1" />Admin
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem 
                    onClick={() => handleNavigation('profile')}
                    className="text-foreground hover:bg-secondary"
                  >
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </DropdownMenuItem>
                  {authState.user.isAdmin && (
                    <DropdownMenuItem 
                      onClick={() => handleNavigation('admin')}
                      className="text-primary hover:bg-secondary"
                    >
                      <Settings className="mr-2 h-4 w-4" />
                      Admin Dashboard
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem 
                    onClick={onLogout}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button 
                onClick={() => onShowAuth(true)}
                variant="outline"
                className="border-border text-foreground hover:bg-secondary font-semibold"
              >
                Sign In
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Theme Toggle Mobile */}
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleTheme}
              className="text-foreground"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="text-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border transition-all duration-300">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left ${
                      currentPage === item.id
                        ? 'primary-gradient text-primary-foreground'
                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </button>
                );
              })}
              
              <button
                onClick={() => handleNavigation('subscription')}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-left font-semibold text-primary hover:bg-secondary"
              >
                <Zap className="w-5 h-5" />
                Premium
              </button>

              {authState.isAuthenticated && authState.user ? (
                <>
                  <div className="h-px my-2 bg-border"></div>
                  <button
                    onClick={() => handleNavigation('profile')}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-left text-muted-foreground hover:bg-secondary hover:text-foreground"
                  >
                    <User className="w-5 h-5" />
                    Profile ({authState.user.name})
                  </button>
                  {authState.user.isAdmin && (
                    <button
                      onClick={() => handleNavigation('admin')}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg text-left text-primary hover:bg-secondary"
                    >
                      <Settings className="w-5 h-5" />
                      Admin Dashboard
                    </button>
                  )}
                  <button
                    onClick={onLogout}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-left text-destructive hover:bg-destructive/10"
                  >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <div className="h-px my-2 bg-border"></div>
                  <button
                    onClick={() => {
                      onShowAuth(true);
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-left font-semibold text-primary hover:bg-secondary"
                  >
                    <User className="w-5 h-5" />
                    Sign In
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}