'use client';
import { Card, CardContent } from '@/components/ui/card';
import { useCallback, useMemo, useState } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  NodeTypes,
} from 'reactflow';
// @ts-ignore: CSS import handled by Next.js/app bundler
import 'reactflow/dist/style.css';
import { Button } from './ui/button';
import { ArrowLeft, Download, ZoomIn, ZoomOut, Presentation } from 'lucide-react';
import type { AnalysisResult } from '@/types';
import ConflictDetection from './ConflictDetection';
import AIOptimizer from './AIOptimizer';
import TimelineView from './TimelineView';
import YouTubeExtractor from './YouTubeExtractor';
import OptimizationComparison from './OptimizationComparison';
import EisenhowerMatrix from './EisenhowerMatrix';
import PresentationMode from './PresentationMode';

interface CanvasProps {
  analysis: AnalysisResult;
  onBack: () => void;
}

const CustomNode = ({ data }: { data: any }) => {
  const colors = {
    goal: 'bg-primary/20 border-primary',
    skill: 'bg-blue-500/20 border-blue-500',
    event: 'bg-purple-500/20 border-purple-500',
    task: 'bg-orange-500/20 border-orange-500',
    deadline: 'bg-red-500/20 border-red-500',
  };

  return (
    <div className={`px-4 py-2 rounded-lg border-2 ${colors[data.type as keyof typeof colors] || 'bg-gray-500/20 border-gray-500'} bg-background`}>
      <div className="font-semibold text-sm">{data.label}</div>
    </div>
  );
};

const nodeTypes: NodeTypes = {
  custom: CustomNode,
};

export default function Canvas({ analysis, onBack }: CanvasProps) {
  const [activeTab, setActiveTab] = useState<'canvas' | 'conflict' | 'optimizer' | 'optimize' | 'timeline' | 'youtube' | 'eisenhower'>('canvas');
  const [availableHours, setAvailableHours] = useState(20);
  const [presentationMode, setPresentationMode] = useState(false);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const generateNodesAndEdges = useCallback(() => {
    const newNodes: Node[] = [];
    const newEdges: Edge[] = [];
    let nodeId = 0;

    // Create goal nodes
    analysis.goals.forEach((goal, i) => {
      const id = `goal-${nodeId++}`;
      newNodes.push({
        id,
        type: 'custom',
        position: { x: 400, y: 100 + i * 150 },
        data: { label: goal, type: 'goal' },
      });
    });

    // Create skill nodes connected to goals
    analysis.skills.forEach((skill, i) => {
      const id = `skill-${nodeId++}`;
      newNodes.push({
        id,
        type: 'custom',
        position: { x: 200, y: 100 + i * 100 },
        data: { label: skill, type: 'skill' },
      });
      if (analysis.goals[0]) {
        newEdges.push({
          id: `edge-${nodeId}`,
          source: id,
          target: `goal-0`,
          animated: true,
        });
      }
    });

    // Create task nodes
    analysis.tasks.forEach((task, i) => {
      const id = `task-${nodeId++}`;
      newNodes.push({
        id,
        type: 'custom',
        position: { x: 600, y: 100 + i * 100 },
        data: { label: task, type: 'task' },
      });
      if (analysis.goals[0]) {
        newEdges.push({
          id: `edge-${nodeId}`,
          source: `goal-0`,
          target: id,
          animated: true,
        });
      }
    });

    // Create event nodes
    analysis.events.forEach((event, i) => {
      const id = `event-${nodeId++}`;
      newNodes.push({
        id,
        type: 'custom',
        position: { x: 800, y: 100 + i * 100 },
        data: { label: event, type: 'event' },
      });
    });

    setNodes(newNodes);
    setEdges(newEdges);
  }, [analysis, setNodes, setEdges]);

  useMemo(() => {
    generateNodesAndEdges();
  }, [generateNodesAndEdges]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="min-h-screen bg-background pt-20 px-4">
      {presentationMode ? (
        <PresentationMode analysis={analysis} onExit={() => setPresentationMode(false)} />
      ) : (
        <div className="container mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-6">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPresentationMode(true)}
              className="gap-2"
            >
              <Presentation className="w-4 h-4" />
              Presentation Mode
            </Button>
            <Button
              variant={activeTab === 'canvas' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('canvas')}
            >
              Canvas
            </Button>
            <Button
              variant={activeTab === 'conflict' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('conflict')}
            >
              Conflicts
            </Button>
            <Button
              variant={activeTab === 'optimize' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('optimize')}
            >
              Optimize
            </Button>
            <Button
              variant={activeTab === 'eisenhower' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('eisenhower')}
            >
              Matrix
            </Button>
            <Button
              variant={activeTab === 'optimizer' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('optimizer')}
            >
              AI Tips
            </Button>
            <Button
              variant={activeTab === 'timeline' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('timeline')}
            >
              Timeline
            </Button>
            <Button
              variant={activeTab === 'youtube' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('youtube')}
            >
              YouTube
            </Button>
          </div>
        </div>

        {activeTab === 'canvas' && (
          <Card className="glass h-[calc(100vh-180px)]">
            <CardContent className="p-0 h-full">
              <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                nodeTypes={nodeTypes}
                fitView
              >
                <Background color="#262626" gap={16} />
                <Controls />
                <MiniMap nodeColor="#22c55e" />
              </ReactFlow>
            </CardContent>
          </Card>
        )}

        {activeTab === 'conflict' && <ConflictDetection analysis={analysis} />}
        {activeTab === 'optimize' && <OptimizationComparison analysis={analysis} availableHours={availableHours} />}
        {activeTab === 'eisenhower' && <EisenhowerMatrix analysis={analysis} />}
        {activeTab === 'optimizer' && <AIOptimizer analysis={analysis} />}
        {activeTab === 'timeline' && <TimelineView analysis={analysis} />}
        {activeTab === 'youtube' && <YouTubeExtractor analysis={analysis} />}
      </div>
      )}
    </div>
  );
}
