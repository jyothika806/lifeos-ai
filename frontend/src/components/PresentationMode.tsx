'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ArrowRight, ArrowLeft, Play, Pause, X, Brain, Network, AlertTriangle, Zap, Target, Clock, Youtube, FileText, CheckCircle2 } from 'lucide-react';
import type { AnalysisResult } from '@/types';

interface Props {
  analysis: AnalysisResult;
  onExit: () => void;
}

type PresentationStep = 'problem' | 'braindump' | 'graph' | 'conflict' | 'explainable' | 'optimize' | 'matrix' | 'timeline' | 'youtube';

const STEPS: { key: PresentationStep; title: string; icon: any; description: string }[] = [
  { key: 'problem', title: 'Problem Statement', icon: Brain, description: 'LifeOS AI transforms unstructured thoughts into visual execution systems' },
  { key: 'braindump', title: 'Brain Dump', icon: FileText, description: 'Users dump all their thoughts, goals, and commitments' },
  { key: 'graph', title: 'Visual Graph', icon: Network, description: 'AI converts text into an interactive dependency graph' },
  { key: 'conflict', title: 'Conflict Detection', icon: AlertTriangle, description: 'Identifies workload conflicts and burnout risks' },
  { key: 'explainable', title: 'Explainable AI', icon: Clock, description: 'Shows reasoning behind every workload estimate' },
  { key: 'optimize', title: 'Optimization', icon: Zap, description: 'Actively restructures plans into better versions' },
  { key: 'matrix', title: 'Eisenhower Matrix', icon: Target, description: 'Classifies tasks by urgency and importance' },
  { key: 'timeline', title: 'Timeline', icon: Clock, description: 'Generates a visual roadmap for execution' },
  { key: 'youtube', title: 'YouTube Extractor', icon: Youtube, description: 'Extracts action items from educational videos' },
];

export default function PresentationMode({ analysis, onExit }: Props) {
  const [currentStep, setCurrentStep] = useState<PresentationStep>('problem');
  const [isPlaying, setIsPlaying] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const nextStep = () => {
    if (stepIndex < STEPS.length - 1) {
      setStepIndex(stepIndex + 1);
      setCurrentStep(STEPS[stepIndex + 1].key);
    }
  };

  const prevStep = () => {
    if (stepIndex > 0) {
      setStepIndex(stepIndex - 1);
      setCurrentStep(STEPS[stepIndex - 1].key);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        if (stepIndex < STEPS.length - 1) {
          nextStep();
        } else {
          setIsPlaying(false);
        }
      }, 5000); // 5 seconds per slide

      return () => clearInterval(interval);
    }
  }, [isPlaying, stepIndex]);

  const currentStepData = STEPS[stepIndex];
  const Icon = currentStepData.icon;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-border">
        <div className="flex items-center gap-4">
          <Brain className="w-8 h-8 text-primary" />
          <h1 className="text-2xl font-bold">LifeOS AI - Presentation Mode</h1>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => setIsPlaying(!isPlaying)}>
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>
          <Button variant="ghost" size="sm" onClick={onExit}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          {STEPS.map((step, index) => (
            <div
              key={step.key}
              className={`flex-1 h-2 rounded-full transition-all ${
                index <= stepIndex ? 'bg-primary' : 'bg-muted'
              }`}
            />
          ))}
        </div>
        <div className="flex justify-between mt-2 text-sm text-muted-foreground">
          <span>Step {stepIndex + 1} of {STEPS.length}</span>
          <span>{currentStepData.title}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 flex items-center justify-center">
        <Card className="max-w-4xl w-full glass">
          <CardHeader className="text-center pb-8">
            <div className="flex justify-center mb-6">
              <div className="p-6 rounded-full bg-primary/10 border border-primary/20">
                <Icon className="w-16 h-16 text-primary" />
              </div>
            </div>
            <CardTitle className="text-5xl mb-4">{currentStepData.title}</CardTitle>
            <CardDescription className="text-2xl">{currentStepData.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Step-specific content */}
            {currentStep === 'problem' && (
              <div className="text-center space-y-6">
                <p className="text-xl text-muted-foreground">
                  Students struggle with managing complex goals, deadlines, internships, projects, and learning plans.
                </p>
                <div className="grid grid-cols-3 gap-6 mt-8">
                  <div className="p-6 bg-card/50 rounded-lg border border-border">
                    <div className="text-3xl font-bold text-red-500 mb-2">85%</div>
                    <div className="text-sm text-muted-foreground">Feel Overwhelmed</div>
                  </div>
                  <div className="p-6 bg-card/50 rounded-lg border border-border">
                    <div className="text-3xl font-bold text-yellow-500 mb-2">92%</div>
                    <div className="text-sm text-muted-foreground">Miss Deadlines</div>
                  </div>
                  <div className="p-6 bg-card/50 rounded-lg border border-border">
                    <div className="text-3xl font-bold text-orange-500 mb-2">78%</div>
                    <div className="text-sm text-muted-foreground">Burnout Risk</div>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 'braindump' && (
              <div className="space-y-6">
                <div className="p-8 bg-card/50 rounded-lg border border-border">
                  <p className="text-lg whitespace-pre-line text-muted-foreground">
                    I am a Computer Science student.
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
                    Available Hours: 20/week.
                  </p>
                </div>
                <div className="text-center">
                  <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-2" />
                  <p className="text-lg font-medium">AI processes unstructured text</p>
                </div>
              </div>
            )}

            {currentStep === 'graph' && (
              <div className="space-y-6">
                <div className="p-8 bg-card/50 rounded-lg border border-border">
                  <div className="grid grid-cols-4 gap-4">
                    {['Amazon Internship', 'DSA', 'OS', 'DBMS', 'Resume', 'LinkedIn', 'Hackathon', 'College'].map((item, i) => (
                      <div key={i} className="p-4 bg-primary/10 rounded-lg border border-primary/20 text-center">
                        <div className="text-sm font-medium">{item}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-center">
                  <Network className="w-12 h-12 text-primary mx-auto mb-2" />
                  <p className="text-lg font-medium">Interactive dependency graph</p>
                </div>
              </div>
            )}

            {currentStep === 'conflict' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-6 bg-red-500/10 rounded-lg border border-red-500/20">
                    <div className="text-4xl font-bold text-red-500 mb-2">295%</div>
                    <div className="text-sm text-muted-foreground">Capacity Usage</div>
                  </div>
                  <div className="p-6 bg-red-500/10 rounded-lg border border-red-500/20">
                    <div className="text-4xl font-bold text-red-500 mb-2">92</div>
                    <div className="text-sm text-muted-foreground">Burnout Risk</div>
                  </div>
                  <div className="p-6 bg-red-500/10 rounded-lg border border-red-500/20">
                    <div className="text-4xl font-bold text-red-500 mb-2">18%</div>
                    <div className="text-sm text-muted-foreground">Completion Probability</div>
                  </div>
                  <div className="p-6 bg-red-500/10 rounded-lg border border-red-500/20">
                    <div className="text-4xl font-bold text-red-500 mb-2">Critical</div>
                    <div className="text-sm text-muted-foreground">Severity</div>
                  </div>
                </div>
                <div className="text-center">
                  <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-2" />
                  <p className="text-lg font-medium">Conflict Detection</p>
                </div>
              </div>
            )}

            {currentStep === 'explainable' && (
              <div className="space-y-6">
                <div className="p-6 bg-card/50 rounded-lg border border-border">
                  <div className="text-lg font-semibold mb-4">DSA - 8 hours (Medium Complexity)</div>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Learning activity with contains learning component</li>
                    <li>• Moderate complexity</li>
                    <li>• Standard effort level for this type of item</li>
                  </ul>
                </div>
                <div className="text-center">
                  <Clock className="w-12 h-12 text-primary mx-auto mb-2" />
                  <p className="text-lg font-medium">Explainable AI - Why each estimate?</p>
                </div>
              </div>
            )}

            {currentStep === 'optimize' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-6 bg-red-500/10 rounded-lg border border-red-500/20">
                    <div className="text-sm text-muted-foreground mb-2">BEFORE</div>
                    <div className="text-3xl font-bold text-red-500">295%</div>
                  </div>
                  <div className="p-6 bg-green-500/10 rounded-lg border border-green-500/20">
                    <div className="text-sm text-muted-foreground mb-2">AFTER</div>
                    <div className="text-3xl font-bold text-green-500">120%</div>
                  </div>
                </div>
                <div className="p-6 bg-primary/10 rounded-lg border border-primary/20 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">Workload Reduced By 59%</div>
                  <div className="text-sm text-muted-foreground">Plan Improved</div>
                </div>
                <div className="text-center">
                  <Zap className="w-12 h-12 text-primary mx-auto mb-2" />
                  <p className="text-lg font-medium">Active Plan Restructuring</p>
                </div>
              </div>
            )}

            {currentStep === 'matrix' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-red-500/10 rounded-lg border border-red-500/20">
                    <div className="font-semibold text-red-500 mb-2">Do First</div>
                    <div className="text-sm text-muted-foreground">Hackathon, Exam</div>
                  </div>
                  <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                    <div className="font-semibold text-blue-500 mb-2">Schedule</div>
                    <div className="text-sm text-muted-foreground">DSA, Internship, Resume</div>
                  </div>
                  <div className="p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                    <div className="font-semibold text-yellow-500 mb-2">Delegate</div>
                    <div className="text-sm text-muted-foreground">Administrative Tasks</div>
                  </div>
                  <div className="p-4 bg-gray-500/10 rounded-lg border border-gray-500/20">
                    <div className="font-semibold text-gray-500 mb-2">Delete</div>
                    <div className="text-sm text-muted-foreground">Learn Flutter</div>
                  </div>
                </div>
                <div className="text-center">
                  <Target className="w-12 h-12 text-primary mx-auto mb-2" />
                  <p className="text-lg font-medium">Eisenhower Matrix - Smart Classification</p>
                </div>
              </div>
            )}

            {currentStep === 'timeline' && (
              <div className="space-y-6">
                <div className="space-y-3">
                  {['Week 1-2: Resume & LinkedIn', 'Week 3-4: DSA Fundamentals', 'Week 5-6: OS & DBMS', 'Week 7-8: Project Building', 'Week 9-10: Interview Prep'].map((item, i) => (
                    <div key={i} className="p-4 bg-card/50 rounded-lg border border-border flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-sm font-bold">
                        {i + 1}
                      </div>
                      <span className="flex-1">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="text-center">
                  <Clock className="w-12 h-12 text-primary mx-auto mb-2" />
                  <p className="text-lg font-medium">Visual Roadmap</p>
                </div>
              </div>
            )}

            {currentStep === 'youtube' && (
              <div className="space-y-6">
                <div className="p-6 bg-card/50 rounded-lg border border-border">
                  <div className="text-lg font-semibold mb-4">Amazon Internship Roadmap Video</div>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Learn Arrays</li>
                    <li>• Learn Trees</li>
                    <li>• Learn Graphs</li>
                    <li>• Learn DBMS</li>
                    <li>• Build Project</li>
                  </ul>
                </div>
                <div className="text-center">
                  <Youtube className="w-12 h-12 text-primary mx-auto mb-2" />
                  <p className="text-lg font-medium">YouTube Action Extractor</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Navigation */}
      <div className="p-6 border-t border-border flex items-center justify-between">
        <Button
          variant="outline"
          size="lg"
          onClick={prevStep}
          disabled={stepIndex === 0}
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Previous
        </Button>
        <Button
          size="lg"
          onClick={nextStep}
          disabled={stepIndex === STEPS.length - 1}
        >
          Next
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  );
}
