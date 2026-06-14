'use client';

import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ArrowRight, Zap, CheckCircle2, Loader2 } from 'lucide-react';
import type { AnalysisResult } from '@/types';
import { API_URL } from '@/lib/constants';

const DEMO_TEXT = `I am a Computer Science student.
I want an Amazon Internship.
Need 200 DSA questions.
Need Operating Systems.
Need DBMS.
Need Resume.
Need LinkedIn.
Need AI Project.
College starts next week.
Hackathon in 7 days.
Need Flutter.
Available Hours: 20/week.`;

interface Props {
  onDemoComplete: (analysis: AnalysisResult) => void;
}

export default function DemoMode({ onDemoComplete }: Props) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  const steps = [
    { title: 'Brain Dump', description: 'Auto-filling demo scenario', duration: 2000 },
    { title: 'AI Analysis', description: 'Processing with AI', duration: 3000 },
    { title: 'Graph Generation', description: 'Building visual graph', duration: 2000 },
    { title: 'Conflict Detection', description: 'Analyzing workload conflicts', duration: 2500 },
    { title: 'Optimization', description: 'Generating optimized plan', duration: 3000 },
    { title: 'Timeline', description: 'Creating roadmap', duration: 2000 },
    { title: 'Complete', description: 'Demo ready', duration: 1000 },
  ];

  const runDemo = async () => {
    setIsRunning(true);
    setCurrentStep(0);

    for (let i = 0; i < steps.length - 1; i++) {
      setCurrentStep(i);
      await new Promise(resolve => setTimeout(resolve, steps[i].duration));
    }

    // Run actual analysis
    try {
      const response = await fetch(`${API_URL}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: DEMO_TEXT }),
      });

      if (response.ok) {
        const result = await response.json();
        setAnalysis(result);
        setCurrentStep(steps.length - 1);
        setTimeout(() => {
          onDemoComplete(result);
        }, 1000);
      }
    } catch (error) {
      console.error('Demo error:', error);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <Card className="glass">
          <CardHeader>
            <CardTitle className="text-3xl flex items-center gap-3">
              <Zap className="w-8 h-8 text-primary" />
              Hackathon Demo Mode
            </CardTitle>
            <CardDescription className="text-lg">
              Watch LifeOS AI transform a student's life in 20 seconds
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {!isRunning && currentStep === 0 ? (
              <div className="text-center space-y-6">
                <div className="p-8 bg-primary/5 rounded-lg border border-primary/20">
                  <p className="text-lg mb-4">Demo Scenario:</p>
                  <p className="text-muted-foreground whitespace-pre-line text-sm">
                    {DEMO_TEXT}
                  </p>
                </div>
                <Button 
                  size="lg" 
                  onClick={runDemo}
                  className="text-xl px-12 py-6"
                >
                  <Zap className="w-6 h-6 mr-2" />
                  Load Demo Scenario
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Progress Steps */}
                <div className="space-y-4">
                  {steps.map((step, index) => {
                    const isCurrent = index === currentStep;
                    const isCompleted = index < currentStep;
                    const isPending = index > currentStep;

                    return (
                      <div
                        key={index}
                        className={`flex items-center gap-4 p-4 rounded-lg transition-all ${
                          isCurrent ? 'bg-primary/10 border border-primary/30' :
                          isCompleted ? 'bg-green-500/10 border border-green-500/20' :
                          'bg-card/50 border border-border'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          isCompleted ? 'bg-green-500' :
                          isCurrent ? 'bg-primary' :
                          'bg-muted'
                        }`}>
                          {isCompleted ? (
                            <CheckCircle2 className="w-5 h-5 text-white" />
                          ) : isCurrent ? (
                            <Loader2 className="w-5 h-5 text-white animate-spin" />
                          ) : (
                            <span className="text-muted-foreground text-sm">{index + 1}</span>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className={`font-medium ${isCurrent ? 'text-primary' : ''}`}>
                            {step.title}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {step.description}
                          </div>
                        </div>
                        {isCurrent && (
                          <ArrowRight className="w-5 h-5 text-primary animate-pulse" />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Expected Results */}
                {currentStep >= 3 && (
                  <div className="p-6 bg-card/50 rounded-lg border border-border">
                    <h3 className="font-semibold mb-4">Expected Results:</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Conflict Severity:</span>
                        <span className="ml-2 text-red-500 font-medium">Critical</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Workload:</span>
                        <span className="ml-2 text-red-500 font-medium">Very High</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Burnout:</span>
                        <span className="ml-2 text-red-500 font-medium">High</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Optimization:</span>
                        <span className="ml-2 text-green-500 font-medium">Reduce DSA, Delay Flutter</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
