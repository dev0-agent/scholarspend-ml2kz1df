import { Menu, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export function Header({ currentView, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <a className="mr-6 flex items-center space-x-2" href="#" onClick={(e) => { e.preventDefault(); onNavigate('dashboard'); }}>
            <GraduationCap className="h-6 w-6" />
            <span className="hidden font-bold sm:inline-block">
              ScholarSpend
            </span>
          </a>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <button
              onClick={() => onNavigate('dashboard')}
              className={`transition-colors hover:text-foreground/80 ${currentView === 'dashboard' ? 'text-foreground' : 'text-foreground/60'}`}
            >
              Dashboard
            </button>
            <button
              onClick={() => onNavigate('history')}
              className={`transition-colors hover:text-foreground/80 ${currentView === 'history' ? 'text-foreground' : 'text-foreground/60'}`}
            >
              History
            </button>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {/* Search or other controls could go here */}
          </div>
          <nav className="flex items-center">
             <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
             </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
