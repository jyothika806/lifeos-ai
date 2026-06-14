'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import { API_URL } from '@/lib/constants';
import type { AnalysisResult } from '@/types';
import Canvas from './Canvas';

interface BrainDumpProps {
  onBack: () => void;
}

export default function BrainDump({ onBack }: BrainDumpProps) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      
      if (!response.ok) throw new Error('Analysis failed');
      
      const result = await response.json();
      setAnalysis(result);
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to analyze. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  if (analysis) {
    return <Canvas analysis={analysis} onBack={() => setAnalysis(null)} />;
  }

  return (
    <div className="min-h-screen bg-background pt-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <Button variant="ghost" onClick={onBack} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <Card className="glass">
          <CardHeader>
            <CardTitle className="text-3xl">Brain Dump</CardTitle>
            <CardDescription className="text-lg">
              Tell us everything on your mind...
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Textarea
              placeholder="I want an Amazon internship. Need DSA. Need OS. Need DBMS. Need Resume. Need LinkedIn. Hackathon in 7 days. College starts next week. Need a project."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="min-h-[300px] text-lg resize-none"
            />
            <div className="flex justify-end">
              <Button 
                size="lg" 
                onClick={handleAnalyze}
                disabled={loading || !text.trim()}
                className="text-lg px-8 py-6"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Analyze My Life
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 text-center text-muted-foreground">
          <p>Example: "I want an Amazon internship. Need DSA, OS, DBMS. Hackathon in 7 days."</p>
        </div>
      </div>
    </div>
  );
}
