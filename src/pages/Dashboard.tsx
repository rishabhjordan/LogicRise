import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/Card";
import { Progress } from "@/src/components/ui/Progress";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Target, BrainCircuit, Zap, Activity, Award, Clock, ArrowUpRight } from "lucide-react";

// Mock data
const performanceData = [
  { day: 'Mon', accuracy: 75, speed: 60 },
  { day: 'Tue', accuracy: 80, speed: 65 },
  { day: 'Wed', accuracy: 78, speed: 70 },
  { day: 'Thu', accuracy: 85, speed: 72 },
  { day: 'Fri', accuracy: 82, speed: 75 },
  { day: 'Sat', accuracy: 90, speed: 80 },
  { day: 'Sun', accuracy: 92, speed: 85 },
];

const categoryData = [
  { name: 'Patterns', score: 90 },
  { name: 'Deduction', score: 75 },
  { name: 'Sequences', score: 85 },
  { name: 'Grids', score: 60 },
];

export function Dashboard() {
  return (
    <div className="container mx-auto max-w-7xl px-4 sm:px-8 py-8 md:py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Dashboard</h1>
          <p className="text-muted-foreground mt-1">Track your strengths one puzzle at a time.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
             <div className="text-sm font-semibold text-primary">Level 4: Logician</div>
             <div className="text-xs text-muted-foreground">1,250 / 2,000 XP</div>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-primary/20 flex items-center justify-center font-bold text-lg text-primary">
            L4
          </div>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Solved</CardTitle>
            <BrainCircuit className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">142</div>
            <p className="text-xs text-muted-foreground mt-1 text-green-600 flex items-center">
              <ArrowUpRight className="h-3 w-3 mr-1" /> +12 this week
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Accuracy</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">84.5%</div>
            <p className="text-xs text-muted-foreground mt-1 text-green-600 flex items-center">
              <ArrowUpRight className="h-3 w-3 mr-1" /> +2.1% this week
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42s</div>
            <p className="text-xs text-muted-foreground mt-1 text-green-600 flex items-center">
              <ArrowUpRight className="h-3 w-3 mr-1" /> -5s faster
            </p>
          </CardContent>
        </Card>
        <Card className="border-orange-200 dark:border-orange-900 bg-orange-50/50 dark:bg-orange-900/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-orange-600 dark:text-orange-400">Current Streak</CardTitle>
            <Zap className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">7 Days</div>
            <p className="text-xs text-orange-500 mt-1">Weekend warrior!</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="md:col-span-2 space-y-6">
          {/* Charts Area */}
          <Card>
            <CardHeader>
              <CardTitle>Consistency & Growth</CardTitle>
              <CardDescription>Your accuracy over the past week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performanceData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={12} tickMargin={10} />
                    <YAxis axisLine={false} tickLine={false} fontSize={12} tickFormatter={(val) => `${val}%`} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      labelStyle={{ fontWeight: 'bold', color: '#0f172a', marginBottom: '4px' }}
                    />
                    <Line type="monotone" dataKey="accuracy" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Activity/Insights Card */}
          <Card>
             <CardHeader>
               <CardTitle>Recent Activity & Badges</CardTitle>
             </CardHeader>
             <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">Latest Badges</h4>
                    <div className="flex gap-3">
                       <div className="flex flex-col items-center justify-center p-3 rounded-lg border bg-secondary/50 min-w-[80px]">
                          <Award className="h-6 w-6 text-amber-500 mb-1" />
                          <span className="text-xs font-medium text-center">First 100</span>
                       </div>
                       <div className="flex flex-col items-center justify-center p-3 rounded-lg border bg-secondary/50 min-w-[80px]">
                          <Zap className="h-6 w-6 text-orange-500 mb-1" />
                          <span className="text-xs font-medium text-center">7 Day</span>
                       </div>
                       <div className="flex flex-col items-center justify-center p-3 rounded-lg border bg-secondary/50 min-w-[80px] opacity-40 grayscale border-dashed">
                          <Target className="h-6 w-6 text-primary mb-1" />
                          <span className="text-xs font-medium text-center">Sniper</span>
                       </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">Recent Sessions</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-sm border-b pb-2">
                        <div>
                          <p className="font-medium">Pattern Recognition Vol 3</p>
                          <p className="text-xs text-muted-foreground">Today, 10:45 AM</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">100%</p>
                          <p className="text-xs text-muted-foreground">+50 XP</p>
                        </div>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <div>
                          <p className="font-medium">Logical Deduction Vol 1</p>
                          <p className="text-xs text-muted-foreground">Yesterday, 8:30 PM</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-amber-600">80%</p>
                          <p className="text-xs text-muted-foreground">+40 XP</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
             </CardContent>
          </Card>
        </div>

        {/* Categories Analysis Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Skill Profile</CardTitle>
              <CardDescription>Your current cognitive strengths</CardDescription>
            </CardHeader>
            <CardContent>
               <div className="mb-6 p-3 bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-900 text-green-800 dark:text-green-300 rounded-lg text-sm flex items-start gap-2">
                 <Activity className="h-4 w-4 mt-0.5 shrink-0" />
                 <p>You are improving in <strong>Deduction</strong>! Your speed increased by 15% this week.</p>
               </div>

               <div className="space-y-5">
                 <div>
                    <div className="flex justify-between text-sm mb-1.5">
                       <span className="font-medium">Pattern Recognition</span>
                       <span className="text-muted-foreground">Strong (Lvl 5)</span>
                    </div>
                    <Progress value={90} className="h-2" />
                 </div>
                 <div>
                    <div className="flex justify-between text-sm mb-1.5">
                       <span className="font-medium">Sequences</span>
                       <span className="text-muted-foreground">Good (Lvl 4)</span>
                    </div>
                    <Progress value={85} className="h-2" />
                 </div>
                 <div>
                    <div className="flex justify-between text-sm mb-1.5">
                       <span className="font-medium">Logical Deduction</span>
                       <span className="text-muted-foreground">Average (Lvl 3)</span>
                    </div>
                    <Progress value={70} className="h-2" />
                 </div>
                 <div>
                    <div className="flex justify-between text-sm mb-1.5">
                       <span className="font-medium text-amber-600">Logic Grids</span>
                       <span className="text-muted-foreground">Weak (Lvl 2)</span>
                    </div>
                    <Progress value={45} className="bg-secondary [&>div]:bg-amber-500 h-2" />
                    <p className="text-xs text-muted-foreground mt-1">Recommended for practice</p>
                 </div>
               </div>

               <div className="mt-8 pt-6 border-t text-center">
                 <p className="text-sm text-muted-foreground mb-4">Focus on your weak areas today to balance your profile.</p>
                 <Link to="/practice">
                    <Button className="w-full">Practice Logic Grids</Button>
                 </Link>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
