import React from "react";
import { Link } from "react-router-dom";
import { BrainCircuit } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="container mx-auto max-w-7xl px-4 sm:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <BrainCircuit className="h-6 w-6 text-primary" />
              <span className="font-bold">LogicRise</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              A free practice space for sharper thinking. Play logic puzzles daily and track your mental growth.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-sm">Product</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link to="/practice" className="hover:text-foreground">Practice</Link></li>
              <li><Link to="/dashboard" className="hover:text-foreground">Dashboard</Link></li>
              <li><a href="#features" className="hover:text-foreground">Features</a></li>
              <li><a href="#pricing" className="hover:text-foreground">Pricing</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-sm">Use Cases</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><span className="hover:text-foreground cursor-pointer">Interview Prep</span></li>
              <li><span className="hover:text-foreground cursor-pointer">Aptitude Tests</span></li>
              <li><span className="hover:text-foreground cursor-pointer">Brain Training</span></li>
              <li><span className="hover:text-foreground cursor-pointer">Student Practice</span></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-sm">Legal & Trust</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><span className="hover:text-foreground cursor-pointer">Privacy Policy</span></li>
              <li><span className="hover:text-foreground cursor-pointer">Terms of Service</span></li>
              <li><span className="hover:text-foreground cursor-pointer">Contact Us</span></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} LogicRise. All rights reserved.</p>
          <p className="mt-4 md:mt-0 max-w-md text-xs">
            We value your privacy. LogicRise is for self-improvement and learning. Your performance metrics are your own.
          </p>
        </div>
      </div>
    </footer>
  );
}
