'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { AnalysisResult, Recommendation } from '@/types';
import { API_URL } from '@/lib/constants';

interface Props {
  analysis: AnalysisResult;
}

export default function AIOptimizer({ analysis }: Props) {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);

  const getRecommendations = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/optimize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ analysis }),
      });
      
      if (!response.ok) throw new Error('Optimization failed');
      
      const result = await response.json();
      setRecommendations(result.recommendations);
    } catch (error) {
      console.error('Error:', error);
      // Fallback recommendations
      setRecommendations([
        {
          id: '1',
          title: 'Complete Resume First',
          description: 'Your resume is the foundation for all applications. Prioritize this before other tasks.',
          priority: 'high',
        },
        {
          id: '2',
          title: 'Focus on Hackathon',
          description: 'With only 7 days left, the hackathon should be your immediate priority.',
          priority: 'high',
        },
        {
          id: '3',
          title: 'Break Down DSA into Smaller Goals',
          description: 'Instead of tackling all DSA at once, focus on one topic per week.',
          priority: 'medium',
        },
        {
          id: '4',
          title: 'Schedule LinkedIn Updates',
          description: 'Dedicate 30 minutes weekly to update your LinkedIn profile.',
          priority: 'medium',
        },
        {
          id: '5',
          title: 'Postpone Additional Learning',
          description: 'Focus on core requirements before adding new skills to your plate.',
          priority: 'low',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRecommendations();
  }, [analysis]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-500/50 bg-red-500/5';
      case 'medium': return 'border-yellow-500/50 bg-yellow-500/5';
      case 'low': return 'border-green-500/50 bg-green-500/5';
      default: return 'border-border';
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500 text-white';
      case 'medium': return 'bg-yellow-500 text-black';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <Card className="glass">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            AI Optimizer
          </CardTitle>
          <CardDescription>
            Personalized recommendations to optimize your execution plan
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={getRecommendations} disabled={loading}>
            {loading ? 'Generating...' : 'Regenerate Recommendations'}
          </Button>
        </CardContent>
      </Card>

      {recommendations.length > 0 && (
        <div className="space-y-4">
          {recommendations.map((rec, index) => (
            <Card key={rec.id} className={`glass border-2 ${getPriorityColor(rec.priority)}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`text-xs font-bold px-2 py-1 rounded ${getPriorityBadge(rec.priority)}`}>
                        {rec.priority.toUpperCase()}
                      </span>
                      <CardTitle className="text-xl">{rec.title}</CardTitle>
                    </div>
                    <CardDescription className="text-base">
                      {rec.description}
                    </CardDescription>
                  </div>
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold">
                    {index + 1}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button variant="outline" size="sm">
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Mark as Done
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {recommendations.length === 0 && !loading && (
        <Card className="glass">
          <CardContent className="py-12 text-center text-muted-foreground">
            <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Click "Generate Recommendations" to get AI-powered suggestions</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
