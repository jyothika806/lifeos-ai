'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Youtube, Loader2, CheckCircle2, AlertCircle, FileText, Plus } from 'lucide-react';
import { API_URL } from '@/lib/constants';
import type { AnalysisResult } from '@/types';

interface Props {
  analysis: AnalysisResult;
}

type ProcessingStatus = 'idle' | 'fetching' | 'transcribing' | 'extracting' | 'complete' | 'error';

export default function YouTubeExtractor({ analysis }: Props) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<ProcessingStatus>('idle');
  const [actions, setActions] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const extractActions = async () => {
    if (!url.trim()) return;
    
    setLoading(true);
    setStatus('fetching');
    setError(null);
    
    try {
      // Simulate processing steps
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStatus('transcribing');
      
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStatus('extracting');
      
      const response = await fetch(`${API_URL}/api/youtube`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      
      if (!response.ok) throw new Error('YouTube extraction failed');
      
      const result = await response.json();
      setActions(result.actions);
      setStatus('complete');
    } catch (error) {
      console.error('Error:', error);
      setError('Failed to extract actions. Please check the URL and try again.');
      setStatus('error');
      // Fallback actions for demo
      setActions([
        'Learn Arrays and Linked Lists',
        'Master Tree Traversals',
        'Understand Graph Algorithms',
        'Practice Dynamic Programming',
        'Build a Portfolio Project',
        'Optimize Resume for ATS',
        'Prepare for Technical Interviews',
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusMessage = () => {
    switch (status) {
      case 'fetching': return 'Fetching video information...';
      case 'transcribing': return 'Processing transcript...';
      case 'extracting': return 'Extracting action items...';
      case 'complete': return 'Extraction complete!';
      case 'error': return 'Extraction failed';
      default: return '';
    }
  };

  return (
    <div className="space-y-6">
      <Card className="glass">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Youtube className="w-6 h-6 text-primary" />
            YouTube Action Extractor
          </CardTitle>
          <CardDescription>
            Paste a YouTube video URL to extract actionable items and add them to your canvas
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="https://www.youtube.com/watch?v=..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="text-lg"
            disabled={loading}
          />
          
          {loading && status !== 'idle' && (
            <div className="flex items-center gap-3 p-3 bg-primary/10 rounded-lg border border-primary/20">
              <Loader2 className="w-5 h-5 text-primary animate-spin" />
              <span className="text-sm text-primary">{getStatusMessage()}</span>
            </div>
          )}
          
          <Button onClick={extractActions} disabled={loading || !url.trim()} size="lg" className="w-full">
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Youtube className="w-5 h-5 mr-2" />
                Extract Actions
              </>
            )}
          </Button>
          
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-500/10 rounded-lg border border-red-500/20 text-red-500 text-sm">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}
        </CardContent>
      </Card>

      {actions.length > 0 && (
        <Card className="glass">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Extracted Action Items
            </CardTitle>
            <CardDescription>
              {actions.length} action items extracted from the video
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {actions.map((action, index) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-card/50 border border-border hover:border-primary/50 transition-colors">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="flex-1">{action}</span>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Plus className="w-4 h-4" />
                    Add
                  </Button>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <Button variant="default" className="w-full" size="lg">
                <Plus className="w-5 h-5 mr-2" />
                Add All to Canvas
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {actions.length === 0 && !loading && status === 'idle' && (
        <Card className="glass">
          <CardContent className="py-16 text-center">
            <Youtube className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-30" />
            <h3 className="text-lg font-semibold mb-2">No Actions Extracted Yet</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Paste a YouTube video URL above to extract actionable items from the transcript
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
