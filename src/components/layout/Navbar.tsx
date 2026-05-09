import React from "react";
import { Link } from "react-router-dom";
import { BrainCircuit } from "lucide-react";
import { Button } from "../ui/Button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8 max-w-7xl">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center space-x-2">
            <BrainCircuit className="h-6 w-6 text-primary" />
            <span className="font-bold inline-block">LogicRise</span>
          </Link>
        </div>
        
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="transition-colors hover:text-foreground/80 text-foreground/60">Home</Link>
          <a href="#features" className="transition-colors hover:text-foreground/80 text-foreground/60">Features</a>
          <Link to="/practice" className="transition-colors hover:text-foreground/80 text-foreground/60">Practice</Link>
          <Link to="/dashboard" className="transition-colors hover:text-foreground/80 text-foreground/60">Dashboard</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/dashboard">
            <Button variant="ghost" className="hidden sm:inline-flex">Login</Button>
          </Link>
          <Link to="/practice">
            <Button>Start Free</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
