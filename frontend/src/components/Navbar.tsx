import { Brain } from 'lucide-react';
import { Button } from './ui/button';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="w-8 h-8 text-primary" />
          <span className="text-xl font-bold">LifeOS AI</span>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm">Features</Button>
          <Button variant="ghost" size="sm">About</Button>
          <Button size="sm">Get Started</Button>
        </div>
      </div>
    </nav>
  );
}
