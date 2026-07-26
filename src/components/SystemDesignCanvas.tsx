/**
 * @license
 * ApexMentor AI - System Design Whiteboard Canvas
 */

import React, { useState } from 'react';
import {
  Server,
  Database,
  Layers,
  Cpu,
  Shield,
  Zap,
  Globe,
  Plus,
  Trash2,
  Share2,
  CheckCircle2,
} from 'lucide-react';

interface ArchNode {
  id: string;
  type: string;
  label: string;
  x: number;
  y: number;
  latency: string;
  status: 'healthy' | 'warning' | 'degraded';
}

export const SystemDesignCanvas: React.FC = () => {
  const [nodes, setNodes] = useState<ArchNode[]>([
    { id: 'n1', type: 'Gateway', label: 'API Gateway / Cloudflare', x: 50, y: 100, latency: '4ms', status: 'healthy' },
    { id: 'n2', type: 'RateLimiter', label: 'Sliding Window Rate Limiter', x: 280, y: 100, latency: '2ms', status: 'healthy' },
    { id: 'n3', type: 'Cache', label: 'Redis L1 Cluster Cache', x: 510, y: 50, latency: '1ms', status: 'healthy' },
    { id: 'n4', type: 'Worker', label: 'Gemini Vector RAG Service', x: 510, y: 170, latency: '18ms', status: 'healthy' },
    { id: 'n5', type: 'VectorDB', label: 'HNSW Vector Store (Milvus)', x: 740, y: 110, latency: '8ms', status: 'healthy' },
  ]);

  const addNode = (type: string, label: string) => {
    const newNode: ArchNode = {
      id: `n-${Date.now()}`,
      type,
      label,
      x: 300 + Math.random() * 100,
      y: 80 + Math.random() * 100,
      latency: `${Math.floor(Math.random() * 10) + 1}ms`,
      status: 'healthy',
    };
    setNodes([...nodes, newNode]);
  };

  const removeNode = (id: string) => {
    setNodes(nodes.filter((n) => n.id !== id));
  };

  return (
    <div className="flex h-full flex-col rounded-lg border border-[#1F1F23] bg-[#0A0A0C] shadow-xl overflow-hidden p-3">
      {/* Canvas Top Toolbar */}
      <div className="mb-2 flex items-center justify-between border-b border-[#1F1F23] pb-2 font-mono">
        <div className="flex items-center space-x-2 text-xs text-[#FAFAFA]">
          <Layers className="h-3.5 w-3.5 text-[#8B5CF6]" />
          <span className="font-bold uppercase tracking-wider text-[11px]">System Architecture Topology</span>
          <span className="rounded bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 px-1.5 py-0.5 text-[9px] text-[#8B5CF6]">
            {nodes.length} NODES
          </span>
        </div>

        {/* Component Palette Buttons */}
        <div className="flex items-center space-x-1.5 text-[10px] font-mono uppercase">
          <button
            onClick={() => addNode('Cache', 'Distributed Cache Node')}
            className="flex items-center space-x-1 rounded border border-[#27272A] bg-[#0F0F12] px-2 py-1 text-[#A1A1AA] hover:border-[#8B5CF6] hover:text-[#FAFAFA]"
          >
            <Plus className="h-3 w-3 text-[#8B5CF6]" />
            <span>+ Cache</span>
          </button>
          <button
            onClick={() => addNode('Queue', 'Kafka Queue')}
            className="flex items-center space-x-1 rounded border border-[#27272A] bg-[#0F0F12] px-2 py-1 text-[#A1A1AA] hover:border-[#8B5CF6] hover:text-[#FAFAFA]"
          >
            <Plus className="h-3 w-3 text-[#8B5CF6]" />
            <span>+ Queue</span>
          </button>
          <button
            onClick={() => addNode('VectorDB', 'Vector Store')}
            className="flex items-center space-x-1 rounded border border-[#27272A] bg-[#0F0F12] px-2 py-1 text-[#A1A1AA] hover:border-[#8B5CF6] hover:text-[#FAFAFA]"
          >
            <Plus className="h-3 w-3 text-[#8B5CF6]" />
            <span>+ VectorDB</span>
          </button>
        </div>
      </div>

      {/* Interactive Grid Board */}
      <div className="relative flex-1 rounded border border-[#1F1F23] bg-[radial-gradient(#1f1f23_1px,transparent_1px)] [background-size:16px_16px] bg-[#050505] p-3">
        <div className="absolute top-2 right-2 flex items-center space-x-1 rounded bg-[#0A0A0C] px-2 py-0.5 text-[9px] font-mono text-[#10B981] border border-[#27272A] uppercase">
          <CheckCircle2 className="h-3 w-3" />
          <span>High-Availability Topology Validated</span>
        </div>

        {/* Render Architecture Nodes */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
          {nodes.map((node) => (
            <div
              key={node.id}
              className="flex items-center justify-between rounded border border-[#1F1F23] bg-[#0F0F12] p-2.5 shadow-lg transition-all hover:border-[#8B5CF6]/60"
            >
              <div className="flex items-center space-x-2">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#8B5CF6]/10 text-[#8B5CF6]">
                  {node.type === 'Gateway' && <Globe className="h-3.5 w-3.5" />}
                  {node.type === 'RateLimiter' && <Shield className="h-3.5 w-3.5" />}
                  {node.type === 'Cache' && <Zap className="h-3.5 w-3.5" />}
                  {node.type === 'Worker' && <Cpu className="h-3.5 w-3.5" />}
                  {node.type === 'VectorDB' && <Database className="h-3.5 w-3.5" />}
                  {node.type === 'Queue' && <Layers className="h-3.5 w-3.5" />}
                </div>
                <div>
                  <div className="font-mono text-xs font-bold text-[#FAFAFA]">{node.label}</div>
                  <div className="flex items-center space-x-2 text-[9px] font-mono text-[#71717A] uppercase">
                    <span>Latency: {node.latency}</span>
                    <span className="text-[#10B981]">p99 &lt; 20ms</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => removeNode(node.id)}
                className="text-[#71717A] hover:text-rose-400"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
