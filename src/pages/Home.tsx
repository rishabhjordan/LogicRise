import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/src/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { MoveRight, Target, TrendingUp, ShieldCheck, CheckCircle2, UserCircle2, Brain } from "lucide-react";

export function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-48 overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-100/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-900/[0.04] dark:bg-bottom" />
        <div className="container mx-auto max-w-7xl px-4 sm:px-8 relative z-10 text-center">
          <Badge className="mb-6 invisible md:visible" variant="secondary">New: Daily Challenges</Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground max-w-4xl mx-auto mb-6">
            Train your brain for <br className="hidden md:block"/> interviews and real-world thinking.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Practice logic every day, track your growth, and discover your strengths. Solve logic puzzles, improve your speed and accuracy, and see how your thinking grows over time.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/practice">
              <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-base">
                Start Free <MoveRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-base">
                See Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Product Mockup (Abstracted with CSS) */}
      <section className="container mx-auto max-w-6xl px-4 sm:px-8 -mt-16 md:-mt-32 relative z-20 pb-24">
        <div className="rounded-xl border bg-card/50 backdrop-blur-sm p-2 shadow-2xl">
          <div className="rounded-lg border bg-background overflow-hidden">
             {/* Mock Header */}
             <div className="h-12 border-b flex items-center px-4 gap-2 bg-muted/30">
               <div className="flex gap-1.5">
                 <div className="w-3 h-3 rounded-full bg-red-400"></div>
                 <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                 <div className="w-3 h-3 rounded-full bg-green-400"></div>
               </div>
             </div>
             {/* Mock Grid */}
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 bg-muted/10 h-[400px]">
                <div className="col-span-2 border-r p-8 flex flex-col justify-center border-b lg:border-b-0">
                  <Badge className="w-fit mb-4">Logical Deduction • Medium</Badge>
                  <h3 className="text-2xl font-bold mb-4">The Server Room Mystery</h3>
                  <p className="text-muted-foreground mb-6 text-lg">
                    Three servers (A, B, C) are running. If Server A is down, Server B must be running. If Server C is running, Server A is also running. Server B is currently down. Is Server C running?
                  </p>
                  <div className="flex gap-3">
                    <Button variant="outline" className="justify-center">Yes</Button>
                    <Button variant="outline" className="justify-center border-primary/50 bg-primary/5">No</Button>
                    <Button variant="outline" className="justify-center">Not enough info</Button>
                  </div>
                </div>
                <div className="p-8 flex flex-col gap-6 bg-background">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                       <span className="font-medium text-muted-foreground">Accuracy</span>
                       <span className="font-bold text-green-600">92%</span>
                    </div>
                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 w-[92%] rounded-full"></div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3 text-sm flex items-center gap-2">
                      <Target className="h-4 w-4" /> Strongest Skills
                    </h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Pattern Recognition</span>
                        <span>Level 12</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Deduction</span>
                        <span>Level 9</span>
                      </div>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-muted/30">
        <div className="container mx-auto max-w-7xl px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Practice smarter, not randomly.</h2>
            <p className="text-muted-foreground text-lg">
              LogicRise provides structured challenge paths to help you build intuition and speed across multiple domains of logical reasoning.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Brain className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Structured Levels</CardTitle>
                <CardDescription>Progress from easy to hard.</CardDescription>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm">
                Unlock new difficulties as you prove your skills. Never get stuck on something too hard, or bored with something too easy.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Daily Challenges</CardTitle>
                <CardDescription>Build a daily habit.</CardDescription>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm">
                Fresh challenges every 24 hours. Compete against your past self and keep your mind sharp with just 5 minutes a day.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Skill Insights</CardTitle>
                <CardDescription>Know your strengths.</CardDescription>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm">
                Our dashboard tracks your accuracy and speed across different puzzle types to help you prepare for interviews effectively.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24">
        <div className="container mx-auto max-w-5xl px-4 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">See how your mind handles pressure.</h2>
            <p className="text-muted-foreground text-lg">Four simple steps to a sharper intellect.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: 1, title: "Create Account", desc: "Sign up free and set your baseline." },
              { step: 2, title: "Pick a Puzzle", desc: "Choose a category or daily challenge." },
              { step: 3, title: "Solve & Improve", desc: "Beat the timer. Learn from mistakes." },
              { step: 4, title: "View Dashboard", desc: "Discover your patterns and strengths." }
            ].map((item) => (
              <div key={item.step} className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full border-2 border-primary text-primary flex items-center justify-center font-bold text-lg mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Target Audiences */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Who uses LogicRise?</h2>
              <p className="text-primary-foreground/80 text-lg mb-8">
                A free practice space for sharper thinking, relied upon by thousands aiming to improve their cognitive agility.
              </p>
              <ul className="space-y-4">
                {[
                  "Job seekers preparing for interviews",
                  "Students preparing for entrance exams",
                  "Freshers preparing for aptitude rounds",
                  "Anyone who wants daily brain training"
                ].map((text, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary-foreground/90" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-background/10 rounded-2xl p-8 backdrop-blur-sm border border-primary-foreground/20">
              <div className="flex gap-4 items-center mb-6">
                <div className="h-12 w-12 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                  <UserCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold">Sarah M.</h4>
                  <p className="text-sm text-primary-foreground/70">Software Engineer Candidate</p>
                </div>
              </div>
              <p className="italic text-lg">
                "LogicRise helped me identify that I was rushing through grid logic questions. Once I saw my accuracy drops in the dashboard, I slowed down. Passed my Amazon loop."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & Pro */}
      <section id="pricing" className="py-24">
         <div className="container mx-auto max-w-4xl px-4 sm:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Simple, transparent access.</h2>
            <p className="text-muted-foreground text-lg mb-16">Everything you need to practice, completely free.</p>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              {/* Free Plan */}
              <Card className="border-primary shadow-md relative overflow-hidden text-left">
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
                  CURRENT
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">Free MVP</CardTitle>
                  <CardDescription>Core practice logic tools</CardDescription>
                  <div className="mt-4 font-bold text-4xl">$0<span className="text-base text-muted-foreground font-normal">/forever</span></div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary"/> Daily challenges</div>
                  <div className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary"/> Basic dashboard</div>
                  <div className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary"/> Level & sequence system</div>
                  <div className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary"/> Streak tracking</div>
                </CardContent>
                <CardContent>
                   <Button className="w-full">Get Started</Button>
                </CardContent>
              </Card>

              {/* Pro Plan */}
              <Card className="opacity-80 flex flex-col justify-center text-left bg-muted/20 border-dashed">
                <CardHeader>
                  <CardTitle className="text-2xl text-muted-foreground">Pro</CardTitle>
                  <CardDescription>Coming later this year</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 opacity-60">
                  <div className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4"/> Advanced analytics</div>
                  <div className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4"/> Huge puzzle library</div>
                  <div className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4"/> Custom practice paths</div>
                  <div className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4"/> Premium comparative reports</div>
                </CardContent>
              </Card>
            </div>
         </div>
      </section>

      {/* Trust & FAQ */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto max-w-4xl px-4 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 text-center">Frequently asked questions.</h2>
          </div>
          <div className="space-y-6">
            <Card>
              <CardHeader className="pb-3"><CardTitle className="text-lg">Is this really free?</CardTitle></CardHeader>
              <CardContent className="text-muted-foreground">Yes! Our core MVP, including daily challenges and basic progression, is fully free.</CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3"><CardTitle className="text-lg">Does this use AI?</CardTitle></CardHeader>
              <CardContent className="text-muted-foreground">No. This platform focuses on structured, hand-crafted logical sequences and puzzles designed to test human reasoning based on fixed rules.</CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3 flex-row items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Is my data private?</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Absolutely. We track your accuracy and speed to power your personal dashboard. We do not secretly document your cognitive profile to sell to employers or recruiters. It's strictly for your self-improvement.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
