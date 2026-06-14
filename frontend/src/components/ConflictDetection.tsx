'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { AlertTriangle, Clock, TrendingDown, Activity, Target, Flame, Gauge, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import type { AnalysisResult, ConflictAnalysis } from '@/types';
import { API_URL } from '@/lib/constants';

interface Props {
  analysis: AnalysisResult;
}

export default function ConflictDetection({ analysis }: Props) {
  const [availableHours, setAvailableHours] = useState(20);
  const [conflictData, setConflictData] = useState<ConflictAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const analyzeConflicts = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/conflict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          analysis, 
          availableHours 
        }),
      });
      
      if (!response.ok) throw new Error('Conflict analysis failed');
      
      const result = await response.json();
      setConflictData(result);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    analyzeConflicts();
  }, [analysis]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'text-red-500';
      case 'High': return 'text-orange-500';
      case 'Medium': return 'text-yellow-500';
      case 'Low': return 'text-green-500';
      default: return 'text-gray-500';
    }
  };

  const getSeverityBg = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-red-500/10 border-red-500/20';
      case 'High': return 'bg-orange-500/10 border-orange-500/20';
      case 'Medium': return 'bg-yellow-500/10 border-yellow-500/20';
      case 'Low': return 'bg-green-500/10 border-green-500/20';
      default: return 'bg-gray-500/10 border-gray-500/20';
    }
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return 'text-red-500';
    if (score >= 60) return 'text-orange-500';
    if (score >= 40) return 'text-yellow-500';
    return 'text-green-500';
  };

  const getCompletionColor = (probability: number) => {
    if (probability >= 70) return 'text-green-500';
    if (probability >= 50) return 'text-yellow-500';
    return 'text-red-500';
  };

  const toggleExpand = (itemId: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  return (
    <div className="space-y-6">
      <Card className="glass">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-6 h-6 text-primary" />
            Advanced Workload Analysis
          </CardTitle>
          <CardDescription>
            Enter your available hours per week to detect conflicts with AI-powered estimation
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="text-sm text-muted-foreground mb-2 block">
                Available Hours per Week
              </label>
              <Input
                type="number"
                value={availableHours}
                onChange={(e) => setAvailableHours(Number(e.target.value))}
                className="text-lg"
              />
            </div>
            <Button onClick={analyzeConflicts} disabled={loading} size="lg">
              {loading ? 'Analyzing...' : 'Analyze Workload'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {conflictData && (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className={`glass ${getSeverityBg(conflictData.metrics.conflict_severity)}`}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Gauge className="w-4 h-4" />
                  Capacity Usage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-3xl font-bold ${getSeverityColor(conflictData.metrics.conflict_severity)}`}>
                  {conflictData.metrics.workload_percentage}%
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {conflictData.metrics.over_capacity_hours > 0 
                    ? `${conflictData.metrics.over_capacity_hours}h over capacity`
                    : 'Within capacity'}
                </div>
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Flame className="w-4 h-4" />
                  Burnout Risk
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-3xl font-bold ${getRiskColor(conflictData.metrics.burnout_risk_score)}`}>
                  {conflictData.metrics.burnout_risk_score}
                </div>
                <div className="text-xs text-muted-foreground mt-1">out of 100</div>
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Completion Prob.
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-3xl font-bold ${getCompletionColor(conflictData.metrics.completion_probability)}`}>
                  {conflictData.metrics.completion_probability}%
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {conflictData.metrics.completion_probability >= 70 ? 'High chance' : 
                   conflictData.metrics.completion_probability >= 50 ? 'Moderate' : 'Low chance'}
                </div>
              </CardContent>
            </Card>

            <Card className={`glass ${getSeverityBg(conflictData.metrics.conflict_severity)}`}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  Severity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-3xl font-bold ${getSeverityColor(conflictData.metrics.conflict_severity)}`}>
                  {conflictData.metrics.conflict_severity}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {conflictData.metrics.conflict_severity === 'Critical' ? 'Immediate action' : ''}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Hours Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle className="text-lg">Hours Comparison</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Available</span>
                  <span className="text-2xl font-bold">{conflictData.metrics.available_hours}h</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Required</span>
                  <span className="text-2xl font-bold text-red-500">{conflictData.metrics.required_hours}h</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: `${Math.min(conflictData.metrics.workload_percentage, 100)}%` }}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader>
                <CardTitle className="text-lg">Workload Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Goals</span>
                  <span className="font-semibold">{conflictData.workload_breakdown.goals}h</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Skills</span>
                  <span className="font-semibold">{conflictData.workload_breakdown.skills}h</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Tasks</span>
                  <span className="font-semibold">{conflictData.workload_breakdown.tasks}h</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Events</span>
                  <span className="font-semibold">{conflictData.workload_breakdown.events}h</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Item Details with Explanations */}
          <Card className="glass">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                Item Effort Estimates
                <HelpCircle className="w-5 h-5 text-muted-foreground" />
              </CardTitle>
              <CardDescription>
                AI-calculated effort hours with explainable reasoning. Click "Why?" to see the breakdown.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {conflictData.item_details.map((item, index) => {
                  const isExpanded = expandedItems.has(`${index}`);
                  return (
                    <div key={index} className="border border-border rounded-lg overflow-hidden">
                      {/* Item Header */}
                      <div 
                        className="flex items-center justify-between p-4 bg-card/50 cursor-pointer hover:bg-card/70 transition-colors"
                        onClick={() => toggleExpand(`${index}`)}
                      >
                        <div className="flex-1">
                          <div className="font-semibold text-base">{item.item}</div>
                          <div className="text-xs text-muted-foreground capitalize flex items-center gap-2">
                            <span>{item.type}</span>
                            <span>•</span>
                            <span>{item.effort}h estimated</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-xs px-2 py-1 rounded font-medium ${
                            item.complexity === 'critical' ? 'bg-red-500/20 text-red-500' :
                            item.complexity === 'high' ? 'bg-orange-500/20 text-orange-500' :
                            item.complexity === 'medium' ? 'bg-yellow-500/20 text-yellow-500' :
                            'bg-green-500/20 text-green-500'
                          }`}>
                            {item.complexity}
                          </span>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </Button>
                        </div>
                      </div>

                      {/* Expandable Explanation */}
                      {isExpanded && item.explanation && (
                        <div className="p-4 bg-background/50 border-t border-border">
                          <div className="mb-3">
                            <div className="text-sm font-medium text-muted-foreground mb-1">Summary</div>
                            <div className="text-sm">{item.explanation.summary}</div>
                          </div>
                          
                          <div className="mb-3">
                            <div className="text-sm font-medium text-muted-foreground mb-2">Reasoning</div>
                            <ul className="space-y-1">
                              {item.explanation.reasoning_points.map((point, i) => (
                                <li key={i} className="text-sm flex items-start gap-2">
                                  <span className="text-primary mt-1">•</span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {item.explanation.characteristics.keywords_found.length > 0 && (
                              <div className="text-xs">
                                <span className="text-muted-foreground">Keywords: </span>
                                {item.explanation.characteristics.keywords_found.map((kw, i) => (
                                  <span key={i} className="inline-block px-2 py-0.5 bg-primary/10 text-primary rounded mr-1">
                                    {kw}
                                  </span>
                                ))}
                              </div>
                            )}
                            {item.explanation.characteristics.has_numeric && (
                              <div className="text-xs">
                                <span className="text-muted-foreground">Quantity: </span>
                                <span className="text-primary font-medium">
                                  {item.explanation.characteristics.numeric_value}
                                  {item.explanation.characteristics.numeric_unit && ` ${item.explanation.characteristics.numeric_unit}`}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Warnings */}
          {conflictData.warnings.length > 0 && (
            <Card className="glass border-red-500/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-500">
                  <AlertTriangle className="w-5 h-5" />
                  Warnings & Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {conflictData.warnings.map((warning, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <TrendingDown className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                      <span>{warning}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
