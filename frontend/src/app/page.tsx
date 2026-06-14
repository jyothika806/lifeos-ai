'use client';

import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { ArrowRight, Brain, Network, Zap, Target } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useState } from 'react';
import BrainDump from '@/components/BrainDump';
import DemoMode from '@/components/DemoMode';
import type { AnalysisResult } from '@/types';

export default function Home() {
  const [showBrainDump, setShowBrainDump] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

  if (showBrainDump) {
    return <BrainDump onBack={() => setShowBrainDump(false)} />;
  }

  if (showDemo) {
    return <DemoMode onDemoComplete={(analysis) => {
      setShowDemo(false);
      setShowBrainDump(true);
    }} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-primary/10 border border-primary/20">
              <Brain className="w-12 h-12 text-primary" />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
            Your Life Is Not A To-Do List
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Convert goals, deadlines, internships, projects and learning plans into a visual execution system.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6"
              onClick={() => setShowBrainDump(true)}
            >
              Start Brain Dump
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-6"
              onClick={() => setShowDemo(true)}
            >
              <Zap className="mr-2 w-5 h-5" />
              Load Demo Scenario
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Why LifeOS AI?</h2>
          <div className="bento-grid">
            <Card className="bento-item">
              <CardHeader>
                <Network className="w-10 h-10 text-primary mb-4" />
                <CardTitle>Visual Graph</CardTitle>
                <CardDescription>
                  See your goals, skills, and tasks as an interactive dependency graph
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="bento-item">
              <CardHeader>
                <Zap className="w-10 h-10 text-primary mb-4" />
                <CardTitle>Conflict Detection</CardTitle>
                <CardDescription>
                  Identify workload conflicts and burnout risks before they happen
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="bento-item">
              <CardHeader>
                <Target className="w-10 h-10 text-primary mb-4" />
                <CardTitle>AI Optimizer</CardTitle>
                <CardDescription>
                  Get personalized recommendations to optimize your execution plan
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 border-t border-border">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Organize Your Life?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Dump your thoughts and let AI transform them into a clear roadmap.
          </p>
          <Button 
            size="lg" 
            className="text-lg px-8 py-6"
            onClick={() => setShowBrainDump(true)}
          >
            Start Brain Dump
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; 2024 LifeOS AI. Built for hackathons.</p>
        </div>
      </footer>
    </div>
  );
}
