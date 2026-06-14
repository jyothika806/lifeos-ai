'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Calendar, Clock } from 'lucide-react';
import type { AnalysisResult, TimelineItem } from '@/types';
import { API_URL } from '@/lib/constants';

interface Props {
  analysis: AnalysisResult;
}

export default function TimelineView({ analysis }: Props) {
  const [timeline, setTimeline] = useState<TimelineItem[]>([]);
  const [loading, setLoading] = useState(false);

  const generateTimeline = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/timeline`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ analysis }),
      });
      
      if (!response.ok) throw new Error('Timeline generation failed');
      
      const result = await response.json();
      setTimeline(result.timeline);
    } catch (error) {
      console.error('Error:', error);
      // Fallback timeline
      const months = ['June', 'July', 'August', 'September', 'October'];
      const allItems = [...analysis.goals, ...analysis.skills, ...analysis.tasks, ...analysis.events];
      
      setTimeline(months.map((month, i) => ({
        month,
        items: allItems.slice(i * 2, (i + 1) * 2),
      })));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generateTimeline();
  }, [analysis]);

  return (
    <div className="space-y-6">
      <Card className="glass">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-6 h-6 text-primary" />
            Timeline Roadmap
          </CardTitle>
          <CardDescription>
            Visual timeline of your goals and tasks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={generateTimeline} disabled={loading}>
            {loading ? 'Generating...' : 'Regenerate Timeline'}
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {timeline.map((item, index) => (
          <div key={index} className="relative">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold">{item.month}</h3>
            </div>
            
            <div className="ml-16 space-y-3">
              {item.items.length > 0 ? (
                item.items.map((task, i) => (
                  <Card key={i} className="glass">
                    <CardContent className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-lg">{task}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <p className="text-muted-foreground italic">No items scheduled</p>
              )}
            </div>

            {index < timeline.length - 1 && (
              <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-border" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
