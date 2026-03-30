import { useRef, useEffect, useCallback, useState } from 'react';
import ForceGraph2D, { type ForceGraphMethods } from 'react-force-graph-2d';
import { actors, relationships, SECTOR_META, type Actor, type SectorType, type ResourceType, type TargetAudience } from '@/data/ecosystem';

interface GraphNode {
  id: string;
  name: string;
  sector: SectorType;
  val: number;
  actor: Actor;
  x?: number;
  y?: number;
}

interface GraphLink {
  source: string;
  target: string;
  type: string;
}

interface Props {
  selectedSectors: SectorType[];
  selectedProvince: string | null;
  selectedResources: ResourceType[];
  selectedAudiences: TargetAudience[];
  onNodeClick: (actor: Actor | null) => void;
  selectedNode: string | null;
}

export default function EcosystemGraph({ selectedSectors, selectedProvince, selectedResources, selectedAudiences, onNodeClick, selectedNode }: Props) {
  const graphRef = useRef<ForceGraphMethods<GraphNode>>(undefined);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new ResizeObserver(entries => {
      const { width, height } = entries[0].contentRect;
      setDimensions({ width, height });
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const filteredActors = actors.filter(a => {
    if (!selectedSectors.includes(a.sector)) return false;
    if (selectedProvince && a.province !== selectedProvince) return false;
    if (selectedResources.length > 0) {
      if (!a.resources || !selectedResources.some(r => a.resources!.includes(r))) return false;
    }
    if (selectedAudiences.length > 0) {
      if (!a.targetAudience || !selectedAudiences.some(ta => a.targetAudience!.includes(ta))) return false;
    }
    return true;
  });

  const filteredIds = new Set(filteredActors.map(a => a.id));

  const nodes: GraphNode[] = filteredActors.map(a => ({
    id: a.id,
    name: a.name,
    sector: a.sector,
    val: relationships.filter(r => r.source === a.id || r.target === a.id).length + 1,
    actor: a,
  }));

  const links: GraphLink[] = relationships
    .filter(r => filteredIds.has(r.source) && filteredIds.has(r.target))
    .map(r => ({ source: r.source, target: r.target, type: r.type }));

  const graphData = { nodes, links };

  const handleNodeClick = useCallback((node: GraphNode) => {
    onNodeClick(node.actor);
    if (graphRef.current) {
      graphRef.current.centerAt(node.x, node.y, 400);
      graphRef.current.zoom(2.5, 400);
    }
  }, [onNodeClick]);

  const paintNode = useCallback((node: GraphNode, ctx: CanvasRenderingContext2D) => {
    const size = Math.sqrt(node.val) * 5 + 4;
    const color = SECTOR_META[node.sector].color;
    const isSelected = node.id === selectedNode;

    // Glow
    if (isSelected) {
      ctx.shadowColor = color;
      ctx.shadowBlur = 20;
    }

    // Circle
    ctx.beginPath();
    ctx.arc(node.x!, node.y!, size, 0, 2 * Math.PI);
    ctx.fillStyle = isSelected ? color : color;
    ctx.globalAlpha = isSelected ? 1 : 0.85;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    // Border
    if (isSelected) {
      ctx.strokeStyle = 'hsl(210, 20%, 92%)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Label
    const label = node.name;
    const fontSize = isSelected ? 11 : 9;
    ctx.font = `${fontSize}px 'Space Grotesk', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = isSelected ? 'hsl(210, 20%, 95%)' : 'hsl(210, 20%, 70%)';
    ctx.fillText(label, node.x!, node.y! + size + 4);
  }, [selectedNode]);

  const paintLink = useCallback((link: any, ctx: CanvasRenderingContext2D) => {
    ctx.beginPath();
    ctx.moveTo(link.source.x, link.source.y);
    ctx.lineTo(link.target.x, link.target.y);
    ctx.strokeStyle = 'hsla(220, 15%, 35%, 0.3)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full" style={{ background: 'hsl(220, 20%, 5%)' }}>
      <ForceGraph2D
        ref={graphRef}
        graphData={graphData}
        width={dimensions.width}
        height={dimensions.height}
        nodeCanvasObject={paintNode}
        linkCanvasObject={paintLink}
        onNodeClick={handleNodeClick}
        onBackgroundClick={() => onNodeClick(null)}
        cooldownTicks={100}
        d3AlphaDecay={0.02}
        d3VelocityDecay={0.3}
        nodeRelSize={6}
        enableZoomInteraction={true}
        enablePanInteraction={true}
        backgroundColor="hsla(0,0%,0%,0)"
      />
    </div>
  );
}
