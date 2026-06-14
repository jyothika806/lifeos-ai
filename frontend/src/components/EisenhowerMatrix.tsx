'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { AlertCircle, Clock, Target, Trash2 } from 'lucide-react';
import type { AnalysisResult, EisenhowerResponse } from '@/types';
import { API_URL } from '@/lib/constants';

interface Props {
  analysis: AnalysisResult;
}

export default function EisenhowerMatrix({ analysis }: Props) {
  const [matrixData, setMatrixData] = useState<EisenhowerResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const classifyMatrix = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/eisenhower`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ analysis }),
      });
      
      if (!response.ok) throw new Error('Matrix classification failed');
      
      const result = await response.json();
      setMatrixData(result);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    classifyMatrix();
  }, [analysis]);

  if (!matrixData) {
    return (
      <Card className="glass">
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Classifying items...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const quadrants = [
    {
      key: 'urgent_important',
      title: 'Do First',
      description: 'Urgent + Important',
      icon: AlertCircle,
      color: 'red',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/20',
      textColor: 'text-red-500',
    },
    {
      key: 'important_not_urgent',
      title: 'Schedule',
      description: 'Important + Not Urgent',
      icon: Target,
      color: 'blue',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
      textColor: 'text-blue-500',
    },
    {
      key: 'urgent_not_important',
      title: 'Delegate',
      description: 'Urgent + Not Important',
      icon: Clock,
      color: 'yellow',
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500/20',
      textColor: 'text-yellow-500',
    },
    {
      key: 'neither',
      title: 'Delete',
      description: 'Neither Urgent Nor Important',
      icon: Trash2,
      color: 'gray',
      bgColor: 'bg-gray-500/10',
      borderColor: 'border-gray-500/20',
      textColor: 'text-gray-500',
    },
  ];

  return (
    <div className="space-y-6">
      <Card className="glass">
        <CardHeader>
          <CardTitle className="text-2xl">Eisenhower Matrix</CardTitle>
          <CardDescription>
            Smart classification of your tasks based on urgency and importance
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quadrants.map((quadrant) => {
          const Icon = quadrant.icon;
          const items = matrixData.matrix[quadrant.key as keyof typeof matrixData.matrix];
          
          return (
            <Card key={quadrant.key} className={`glass ${quadrant.bgColor} ${quadrant.borderColor}`}>
              <CardHeader>
                <CardTitle className={`flex items-center gap-2 ${quadrant.textColor}`}>
                  <Icon className="w-5 h-5" />
                  {quadrant.title}
                </CardTitle>
                <CardDescription>{quadrant.description}</CardDescription>
              </CardHeader>
              <CardContent>
                {items.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    No items in this quadrant
                  </div>
                ) : (
                  <div className="space-y-2">
                    {items.map((item, index) => (
                      <div
                        key={index}
                        className="p-3 bg-background/50 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer"
                      >
                        <div className="font-medium">{item.item}</div>
                        <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                          <span className="capitalize">{item.type}</span>
                          <span>•</span>
                          <span>Urgency: {Math.round(item.urgency * 100)}%</span>
                          <span>•</span>
                          <span>Importance: {Math.round(item.importance * 100)}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
