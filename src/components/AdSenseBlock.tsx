import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

interface AdSenseBlockProps {
  size: 'banner' | 'rectangle' | 'skyscraper' | 'square' | 'mobile';
  className?: string;
  title?: string;
}

export function AdSenseBlock({ size, className = '', title }: AdSenseBlockProps) {
  const getAdDimensions = () => {
    switch (size) {
      case 'banner':
        return { width: '728px', height: '90px', label: '728x90 Leaderboard' };
      case 'rectangle':
        return { width: '300px', height: '250px', label: '300x250 Medium Rectangle' };
      case 'skyscraper':
        return { width: '160px', height: '600px', label: '160x600 Wide Skyscraper' };
      case 'square':
        return { width: '250px', height: '250px', label: '250x250 Square' };
      case 'mobile':
        return { width: '320px', height: '100px', label: '320x100 Mobile Banner' };
      default:
        return { width: '300px', height: '250px', label: '300x250 Medium Rectangle' };
    }
  };

  const { width, height, label } = getAdDimensions();

  return (
    <div className={`flex justify-center ${className}`}>
      <Card className="glass-card border-[var(--border-color)] max-w-full overflow-hidden">
        <CardContent className="p-4">
          {title && (
            <div className="text-center mb-3">
              <Badge variant="outline" className="text-xs text-gray-400 border-gray-600">
                {title}
              </Badge>
            </div>
          )}
          <div 
            className="bg-gradient-to-br from-[var(--surface-bg)] to-[var(--card-bg)] rounded-lg flex flex-col items-center justify-center text-gray-500 border border-[var(--border-color)] relative overflow-hidden"
            style={{ 
              width: size === 'mobile' ? '100%' : width, 
              height,
              maxWidth: '100%'
            }}
          >
            {/* Subtle pattern background */}
            <div className="absolute inset-0 opacity-5">
              <div className="w-full h-full" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                backgroundSize: '30px 30px'
              }}>
              </div>
            </div>
            
            <div className="text-center z-10">
              <div className="text-sm font-medium mb-1 text-[var(--cyber-blue)]">
                AdSense Placement
              </div>
              <div className="text-xs text-gray-600 mono">
                {label}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}