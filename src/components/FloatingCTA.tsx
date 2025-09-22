import { useState, useEffect } from 'react';
import { Button } from "./ui/button";
import { Zap, X } from 'lucide-react';

interface FloatingCTAProps {
  onNavigate: (page: string) => void;
}

export function FloatingCTA({ onNavigate }: FloatingCTAProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isDismissed) {
        setIsVisible(true);
      }
    }, 3000); // Show after 3 seconds

    return () => clearTimeout(timer);
  }, [isDismissed]);

  const handleDismiss = () => {
    setIsVisible(false);
    setIsDismissed(true);
  };

  if (!isVisible || isDismissed) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-4 duration-500">
      <div className="relative">
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full primary-gradient opacity-30 blur-lg animate-pulse"></div>
        
        {/* Main button */}
        <div className="relative glass-card rounded-full p-1">
          <Button
            onClick={() => {
              onNavigate('subscription');
              setIsVisible(false);
            }}
            className="rounded-full w-16 h-16 primary-gradient text-black font-bold shadow-2xl hover:scale-105 transition-transform duration-200"
          >
            <Zap className="w-8 h-8" />
          </Button>
          
          {/* Dismiss button */}
          <button
            onClick={handleDismiss}
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        </div>

        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-3 w-48 glass-card rounded-lg p-3 opacity-90">
          <div className="text-sm text-white font-medium mb-1">
            🚀 Get Premium Access!
          </div>
          <div className="text-xs text-gray-300">
            Join 5,000+ traders making profit with our meme coin signals
          </div>
          {/* Arrow */}
          <div className="absolute top-full right-6 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-700"></div>
        </div>
      </div>
    </div>
  );
}