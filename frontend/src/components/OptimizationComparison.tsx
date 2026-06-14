'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ArrowRight, TrendingDown, TrendingUp, CheckCircle2, Zap, Target, Flame, Gauge } from 'lucide-react';
import type { AnalysisResult, OptimizationResponse } from '@/types';
import { API_URL } from '@/lib/constants';

interface Props {
  analysis: AnalysisResult;
  availableHours: number;
}

export default function OptimizationComparison({ analysis, availableHours }: Props) {
  const [optimizationData, setOptimizationData] = useState<OptimizationResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const optimize = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/optimize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ analysis, availableHours }),
      });
      
      if (!response.ok) throw new Error('Optimization failed');
      
      const result = await response.json();
      setOptimizationData(result);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    optimize();
  }, [analysis, availableHours]);

  if (!optimizationData) {
    return (
      <Card className="glass">
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Generating optimized plan...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const { before, after, changes, improvements } = optimizationData.comparison;

  const getChangeColor = (before: number, after: number, inverse: boolean = false) => {
    const diff = after - before;
    if (inverse) {
      // For metrics where lower is better (burnout, workload)
      return diff < 0 ? 'text-green-500' : diff > 0 ? 'text-red-500' : 'text-gray-500';
    } else {
      // For metrics where higher is better (completion probability)
      return diff > 0 ? 'text-green-500' : diff < 0 ? 'text-red-500' : 'text-gray-500';
    }
  };

  const getChangeArrow = (before: number, after: number, inverse: boolean = false) => {
    const diff = after - before;
    if (inverse) {
      return diff < 0 ? <TrendingDown className="w-4 h-4" /> : diff > 0 ? <TrendingUp className="w-4 h-4" /> : null;
    } else {
      return diff > 0 ? <TrendingUp className="w-4 h-4" /> : diff < 0 ? <TrendingDown className="w-4 h-4" /> : null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Badge */}
      <Card className="glass bg-gradient-to-r from-primary/20 to-primary/5 border-primary/30">
        <CardContent className="py-8">
          <div className="flex items-center justify-center gap-4">
            <Zap className="w-12 h-12 text-primary" />
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-1">
                Plan Improved
              </div>
              <div className="text-lg text-muted-foreground">
                Workload Reduced By {improvements.workload_reduction_percent}%
              </div>
            </div>
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
        </CardContent>
      </Card>

      {/* Before/After Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Before */}
        <Card className="glass border-red-500/20">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2 text-red-500">
              <Target className="w-6 h-6" />
              Before
            </CardTitle>
            <CardDescription>Original plan analysis</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-red-500/10 rounded-lg border border-red-500/20">
              <div className="text-sm text-muted-foreground mb-1">Capacity Usage</div>
              <div className="text-3xl font-bold text-red-500">{before.metrics.workload_percentage}%</div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Required Hours</div>
                <div className="text-2xl font-bold">{before.metrics.required_hours}h</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Burnout Risk</div>
                <div className="text-2xl font-bold text-red-500">{before.metrics.burnout_risk_score}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Completion</div>
                <div className="text-2xl font-bold text-red-500">{before.metrics.completion_probability}%</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Items</div>
                <div className="text-2xl font-bold">{before.item_count}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* After */}
        <Card className="glass border-green-500/20">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2 text-green-500">
              <CheckCircle2 className="w-6 h-6" />
              After Optimization
            </CardTitle>
            <CardDescription>Optimized plan analysis</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/20">
              <div className="text-sm text-muted-foreground mb-1">Capacity Usage</div>
              <div className="text-3xl font-bold text-green-500">{after.metrics.workload_percentage}%</div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Required Hours</div>
                <div className="text-2xl font-bold text-green-500">{after.metrics.required_hours}h</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Burnout Risk</div>
                <div className="text-2xl font-bold text-green-500">{after.metrics.burnout_risk_score}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Completion</div>
                <div className="text-2xl font-bold text-green-500">{after.metrics.completion_probability}%</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Items</div>
                <div className="text-2xl font-bold">{after.item_count}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Comparison with Arrows */}
      <Card className="glass">
        <CardHeader>
          <CardTitle className="text-lg">Metric Improvements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Workload */}
            <div className="flex items-center justify-between p-4 bg-card/50 rounded-lg">
              <div className="flex items-center gap-4">
                <Gauge className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium">Capacity Usage</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-red-500">{before.metrics.workload_percentage}%</span>
                <ArrowRight className="w-6 h-6 text-primary" />
                <span className="text-2xl font-bold text-green-500">{after.metrics.workload_percentage}%</span>
              </div>
            </div>

            {/* Burnout Risk */}
            <div className="flex items-center justify-between p-4 bg-card/50 rounded-lg">
              <div className="flex items-center gap-4">
                <Flame className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium">Burnout Risk</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-red-500">{before.metrics.burnout_risk_score}</span>
                <ArrowRight className="w-6 h-6 text-primary" />
                <span className="text-2xl font-bold text-green-500">{after.metrics.burnout_risk_score}</span>
              </div>
            </div>

            {/* Completion Probability */}
            <div className="flex items-center justify-between p-4 bg-card/50 rounded-lg">
              <div className="flex items-center gap-4">
                <Target className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium">Completion Probability</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-red-500">{before.metrics.completion_probability}%</span>
                <ArrowRight className="w-6 h-6 text-primary" />
                <span className="text-2xl font-bold text-green-500">{after.metrics.completion_probability}%</span>
              </div>
            </div>

            {/* Required Hours */}
            <div className="flex items-center justify-between p-4 bg-card/50 rounded-lg">
              <div className="flex items-center gap-4">
                <Zap className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium">Required Hours</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-red-500">{before.metrics.required_hours}h</span>
                <ArrowRight className="w-6 h-6 text-primary" />
                <span className="text-2xl font-bold text-green-500">{after.metrics.required_hours}h</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Changes Applied */}
      <Card className="glass">
        <CardHeader>
          <CardTitle className="text-lg">Optimization Changes Applied</CardTitle>
          <CardDescription>Strategies used to improve your plan</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {changes.map((change, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-card/50 rounded-lg border border-border">
                <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="font-medium">{change.description}</div>
                  <div className="text-sm text-muted-foreground capitalize">Impact: {change.impact}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Regenerate Button */}
      <div className="flex justify-center">
        <Button onClick={optimize} disabled={loading} size="lg" className="w-full md:w-auto">
          {loading ? 'Regenerating...' : 'Regenerate Optimization'}
        </Button>
      </div>
    </div>
  );
}
