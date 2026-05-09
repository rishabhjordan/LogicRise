import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/src/components/ui/Button";
import { Progress } from "@/src/components/ui/Progress";
import { Card } from "@/src/components/ui/Card";
import { Clock, X, CheckCircle2, XCircle, ArrowRight, Brain, Zap, Target } from "lucide-react";
import { getPuzzlesByCategory, Puzzle, PuzzleCategory } from "@/src/data/puzzles";

export function PracticeSession() {
  const navigate = useNavigate();
  const { categoryId } = useParams<{ categoryId: string }>();
  
  const [puzzles, setPuzzles] = useState<Puzzle[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeTracker, setTimeTracker] = useState(0);
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  // Initialize puzzles on mount
  useEffect(() => {
    const categoryType = (categoryId || 'all') as PuzzleCategory | 'all';
    // Load up to 10 random puzzles for this session
    const loadedPuzzles = getPuzzlesByCategory(categoryType, 10);
    setPuzzles(loadedPuzzles);
  }, [categoryId]);

  // Simple timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (!isSubmitted && !sessionCompleted && puzzles.length > 0) {
      interval = setInterval(() => {
        setTimeTracker((t) => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isSubmitted, sessionCompleted, puzzles]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelect = (idx: number) => {
    if (isSubmitted) return;
    setSelectedAnswer(idx);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null || !currentPuzzle) return;
    setIsSubmitted(true);
    if (selectedAnswer === currentPuzzle.correctAnswer) {
      setCorrectCount(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < puzzles.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsSubmitted(false);
    } else {
      setSessionCompleted(true);
    }
  };

  if (puzzles.length === 0) {
    return <div className="p-8 text-center text-muted-foreground mt-24">Loading interview puzzles...</div>;
  }

  // Summary View
  if (sessionCompleted) {
    const accuracy = Math.round((correctCount / puzzles.length) * 100);
    return (
      <div className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-card rounded-2xl border p-8 shadow-xl text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            {accuracy >= 80 ? (
              <Zap className="h-10 w-10 text-orange-500" />
            ) : (
              <Target className="h-10 w-10 text-primary" />
            )}
          </div>
          <h1 className="text-3xl font-black text-foreground mb-2">Session Complete</h1>
          <p className="text-muted-foreground mb-8">You survived today's logic gauntlet.</p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-muted/30 border p-4 rounded-xl">
              <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Accuracy</p>
              <p className={`text-2xl font-black ${accuracy >= 80 ? 'text-green-600 dark:text-green-400' : 'text-foreground'}`}>{accuracy}%</p>
            </div>
            <div className="bg-muted/30 border p-4 rounded-xl">
              <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Total Time</p>
              <p className="text-2xl font-black text-foreground">{formatTime(timeTracker)}</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <Button variant="outline" className="flex-1" onClick={() => navigate('/practice')}>Exit</Button>
            <Button className="flex-1" onClick={() => window.location.reload()}>Train Again</Button>
          </div>
        </div>
      </div>
    );
  }

  const currentPuzzle = puzzles[currentIndex];
  const progressPercent = ((currentIndex + 1) / puzzles.length) * 100;
  const categoryName = categoryId === 'patterns' ? 'Pattern Recognition' : 
                       categoryId === 'deduction' ? 'Logical Deduction' : 
                       categoryId === 'grids' ? 'Logic Grids' : 'Mixed Assessment';

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col">
      {/* Top Bar */}
      <header className="h-16 border-b flex items-center justify-between px-4 sm:px-8 bg-background">
        <div className="flex items-center gap-4 flex-1">
          <Button variant="ghost" size="icon" onClick={() => navigate('/practice')}>
            <X className="h-4 w-4" />
          </Button>
          <div className="hidden sm:block">
            <h2 className="font-bold text-sm">{categoryName}</h2>
            <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest mt-0.5">Question {currentIndex + 1} of {puzzles.length}</p>
          </div>
        </div>
        
        <div className="flex-1 max-w-md mx-auto hidden md:block">
           <Progress value={progressPercent} className="h-2" />
        </div>

        <div className="flex-1 flex justify-end items-center gap-4">
           <div className="flex items-center gap-2 text-sm font-bold bg-muted/50 px-3 py-1.5 rounded-md text-slate-700 dark:text-slate-200 border">
             <Clock className="h-4 w-4 text-muted-foreground" />
             {formatTime(timeTracker)}
           </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-900/50 pb-28">
        <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
          
          <div className="md:hidden w-full mb-8">
            <div className="flex justify-between text-[11px] font-bold tracking-widest uppercase mb-2 text-muted-foreground">
               <span>Question {currentIndex + 1} of {puzzles.length}</span>
               <span>{Math.round(progressPercent)}%</span>
            </div>
            <Progress value={progressPercent} className="h-1.5" />
          </div>

          <Card className="p-6 md:p-10 mb-8 border-t-4 border-t-primary shadow-sm bg-background">
            <div className="flex gap-2 items-center mb-6">
              <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded">Level {currentPuzzle.level}</span>
              <span className="text-[10px] font-bold bg-muted text-muted-foreground px-2 py-0.5 rounded capitalize">{currentPuzzle.category}</span>
            </div>
            
            <h1 className="text-xl md:text-2xl font-bold mb-6 leading-relaxed text-foreground">
              {currentPuzzle.question}
            </h1>
            
            <div className="space-y-3 mt-8">
              {currentPuzzle.options.map((text, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={isSubmitted}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between
                    ${selectedAnswer === idx ? 'border-primary bg-primary/5' : 'border-border hover:border-border/80 hover:bg-muted/30'}
                    ${isSubmitted && idx === currentPuzzle.correctAnswer ? '!border-green-500 !bg-green-50/50 dark:!bg-green-900/20' : ''}
                    ${isSubmitted && selectedAnswer === idx && idx !== currentPuzzle.correctAnswer ? '!border-red-500 !bg-red-50/50 dark:!bg-red-900/20' : ''}
                    ${isSubmitted && selectedAnswer !== idx && idx !== currentPuzzle.correctAnswer ? 'opacity-50' : ''}
                  `}
                >
                  <span className="font-semibold text-sm sm:text-base">{text}</span>
                  {isSubmitted && idx === currentPuzzle.correctAnswer && <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-500 shrink-0" />}
                  {isSubmitted && selectedAnswer === idx && idx !== currentPuzzle.correctAnswer && <XCircle className="h-5 w-5 text-red-600 dark:text-red-500 shrink-0" />}
                </button>
              ))}
            </div>
          </Card>

          {isSubmitted && (
             <div className={`p-6 rounded-xl border animate-in fade-in slide-in-from-bottom-4 shadow-sm
                ${selectedAnswer === currentPuzzle.correctAnswer ? 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-900/50' : 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-900/50'}
             `}>
               <h3 className={`font-bold flex items-center gap-2 mb-3
                 ${selectedAnswer === currentPuzzle.correctAnswer ? 'text-green-800 dark:text-green-400' : 'text-red-800 dark:text-red-400'}
               `}>
                 {selectedAnswer === currentPuzzle.correctAnswer ? (
                   <><CheckCircle2 className="h-5 w-5" /> Logic Validated</>
                 ) : (
                   <><XCircle className="h-5 w-5" /> Logical Fallacy</>
                 )}
               </h3>
               <div className="text-sm text-foreground/80 leading-relaxed font-medium">
                 <p className="mb-2 uppercase text-[10px] font-bold tracking-widest text-muted-foreground">Explanation Summary</p>
                 <div className="whitespace-pre-line text-slate-700 dark:text-slate-300">
                   {currentPuzzle.explanation}
                 </div>
               </div>
             </div>
          )}

        </div>
      </main>

      {/* Bottom Action Bar */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 border-t bg-background/95 backdrop-blur z-10 shadow-[0_-4px_12px_-1px_rgb(0,0,0,0.05)]">
         <div className="container mx-auto max-w-3xl flex justify-between items-center">
            <div className="text-sm font-medium">
               {isSubmitted && selectedAnswer === currentPuzzle.correctAnswer && <span className="text-green-600 dark:text-green-400 font-bold bg-green-100 dark:bg-green-900/30 px-3 py-1 rounded-md">+ {10 * currentPuzzle.level} XP</span>}
            </div>
            {!isSubmitted ? (
              <Button 
                onClick={handleSubmit} 
                disabled={selectedAnswer === null} 
                size="lg" 
                className="w-full sm:w-auto px-10 h-12 shadow-sm font-bold text-sm"
              >
                Submit Inference
              </Button>
            ) : (
              <Button 
                onClick={handleNext} 
                size="lg" 
                className="w-full sm:w-auto px-10 h-12 bg-foreground text-background hover:bg-foreground/90 shadow-sm font-bold text-sm"
              >
                {currentIndex < puzzles.length - 1 ? 'Next Challenge' : 'Complete Session'} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
         </div>
      </footer>
    </div>
  );
}
