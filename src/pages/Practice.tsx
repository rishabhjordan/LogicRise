import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import { Progress } from "@/src/components/ui/Progress";
import { Brain, Calendar, Grid3X3, ArrowRight, LockIcon, UnlockIcon, Zap } from "lucide-react";

export function Practice() {
  return (
    <div className="container mx-auto max-w-7xl px-4 sm:px-8 py-8 md:py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
        <div>
           <Badge variant="secondary" className="mb-2"><Calendar className="w-3 h-3 mr-1" /> Today's Focus</Badge>
          <h1 className="text-3xl font-bold tracking-tight">Practice Hub</h1>
          <p className="text-muted-foreground mt-1">Select a category and challenge your mind.</p>
        </div>
      </div>

      {/* Daily Challenge Highlight */}
      <Card className="mb-12 border-primary/50 relative overflow-hidden bg-primary/5 dark:bg-primary/10">
        <div className="absolute right-0 top-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center justify-between relative z-10 gap-6">
           <div>
             <div className="flex items-center gap-2 mb-2">
                <Zap className="h-5 w-5 text-orange-500" />
                <h2 className="text-xl font-bold">Daily Challenge: The Liar's Paradox</h2>
             </div>
             <p className="text-muted-foreground mb-4 max-w-2xl">
               A specialized 5-minute challenge testing your ability to decode statements where some actors always lie and some always tell the truth.
             </p>
             <div className="flex gap-4 text-sm font-medium">
                <div className="bg-background rounded-md px-3 py-1 border shadow-sm">Reward: +100 XP</div>
                <div className="bg-background rounded-md px-3 py-1 border shadow-sm">Time Limit: 5:00</div>
             </div>
           </div>
           <Link to="/practice/session/all">
             <Button size="lg" className="shrink-0 w-full md:w-auto h-12">
                Start Challenge <ArrowRight className="ml-2 h-4 w-4" />
             </Button>
           </Link>
        </CardContent>
      </Card>

      <h3 className="text-xl font-bold mb-6">Structured Core Paths</h3>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Category 1 */}
        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex justify-between items-start mb-2">
              <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                <Grid3X3 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <Badge variant="outline">Level 5</Badge>
            </div>
            <CardTitle>Pattern Recognition</CardTitle>
            <CardDescription>Find the next item in abstract graphic sequences.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
             <div className="space-y-1 mb-4">
               <div className="flex justify-between text-sm">
                 <span className="text-muted-foreground">Progress</span>
                 <span className="font-medium">24 / 50</span>
               </div>
               <Progress value={48} className="h-2" />
             </div>
             
             <div className="space-y-2 mt-6">
                <div className="flex items-center justify-between p-2 rounded-md bg-secondary/50 text-sm">
                  <div className="flex items-center gap-2">
                    <UnlockIcon className="h-3 w-3 text-green-500" /> Vol 1: Basics
                  </div>
                  <span className="text-green-600 font-medium">100%</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-md bg-primary/5 border border-primary/20 text-sm font-medium">
                  <div className="flex items-center gap-2">
                    Vol 2: Rotations
                  </div>
                  <span className="text-primary">Continue</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-md opacity-50 text-sm">
                  <div className="flex items-center gap-2">
                    <LockIcon className="h-3 w-3" /> Vol 3: Matrices
                  </div>
                </div>
             </div>
          </CardContent>
          <CardFooter>
             <Link to="/practice/session/patterns" className="w-full">
               <Button className="w-full" variant="outline">Resume Vol 2</Button>
             </Link>
          </CardFooter>
        </Card>

        {/* Category 2 */}
        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex justify-between items-start mb-2">
              <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900 flex items-center justify-center">
                <Brain className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <Badge variant="outline">Level 3</Badge>
            </div>
            <CardTitle>Logical Deduction</CardTitle>
            <CardDescription>Extract conclusions from given premises and rules.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
             <div className="space-y-1 mb-4">
               <div className="flex justify-between text-sm">
                 <span className="text-muted-foreground">Progress</span>
                 <span className="font-medium">10 / 50</span>
               </div>
               <Progress value={20} className="h-2" />
             </div>
             
             <div className="space-y-2 mt-6">
                <div className="flex items-center justify-between p-2 rounded-md bg-secondary/50 text-sm">
                  <div className="flex items-center gap-2">
                    <UnlockIcon className="h-3 w-3 text-green-500" /> Vol 1: Syllogisms
                  </div>
                  <span className="text-green-600 font-medium">100%</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-md bg-primary/5 border border-primary/20 text-sm font-medium">
                  <div className="flex items-center gap-2">
                    Vol 2: Conditionals
                  </div>
                  <span className="text-primary">Continue</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-md opacity-50 text-sm">
                  <div className="flex items-center gap-2">
                    <LockIcon className="h-3 w-3" /> Vol 3: Complex Rules
                  </div>
                </div>
             </div>
          </CardContent>
          <CardFooter>
             <Link to="/practice/session/deduction" className="w-full">
               <Button className="w-full text-primary bg-primary/10 hover:bg-primary/20 border-0">Resume Vol 2</Button>
             </Link>
          </CardFooter>
        </Card>

        {/* Category 3 */}
        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex justify-between items-start mb-2">
              <div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                <Grid3X3 className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <Badge variant="outline">Level 1</Badge>
            </div>
            <CardTitle>Logic Grids</CardTitle>
            <CardDescription>Match variables using cross-referencing clues.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 opacity-70">
             <div className="space-y-1 mb-4">
               <div className="flex justify-between text-sm">
                 <span className="text-muted-foreground">Progress</span>
                 <span className="font-medium">0 / 30</span>
               </div>
               <Progress value={0} className="h-2" />
             </div>
             
             <div className="space-y-2 mt-6">
                <div className="flex items-center justify-between p-2 rounded-md bg-primary/5 border border-primary/20 text-sm font-medium">
                  <div className="flex items-center gap-2">
                    Vol 1: 3x3 Grids
                  </div>
                  <span className="text-primary">Start</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-md opacity-50 text-sm">
                  <div className="flex items-center gap-2">
                    <LockIcon className="h-3 w-3" /> Vol 2: 4x4 Grids
                  </div>
                </div>
             </div>
          </CardContent>
          <CardFooter>
             <Link to="/practice/session/grids" className="w-full">
               <Button className="w-full" variant="outline">Start Category</Button>
             </Link>
          </CardFooter>
        </Card>
      </div>

    </div>
  );
}
