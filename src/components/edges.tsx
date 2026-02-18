import type { NodeData } from "@/context/NodeContext";
import {
  CONNECTOR_OFFSET,
  NODE_HEIGHT,
  NODE_WIDTH,
} from "@/context/NodeContext";

const getConnectors = (node: NodeData) => ({
  top: { x: node.x + NODE_WIDTH / 2, y: node.y - CONNECTOR_OFFSET },
  bottom: {
    x: node.x + NODE_WIDTH / 2,
    y: node.y + NODE_HEIGHT + CONNECTOR_OFFSET,
  },
});

export const Edges = ({ nodes }: { nodes: NodeData[] }) => {
  const parentMap = new Map(nodes.map((n) => [n.id, n]));

  return (
    <svg className="absolute inset-0 pointer-events-none z-0 overflow-visible">
      <defs>
        <marker
          id="arrowhead"
          markerWidth="6"
          markerHeight="4"
          refX="5"
          refY="2"
          orient="auto"
        >
          <polygon points="0 0, 6 2, 0 4" fill="var(--purple)" />
        </marker>
      </defs>
      {nodes
        .filter((n) => n.parentId)
        .map((node) => {
          const parent = parentMap.get(node.parentId!);
          if (!parent) return null;
          const from = getConnectors(parent).bottom;
          const to = getConnectors(node).top;
          return (
            <path
              key={`${parent.id}-${node.id}`}
              d={`M ${from.x} ${from.y} L ${to.x} ${to.y}`}
              fill="none"
              stroke="var(--purple)"
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
            />
          );
        })}
    </svg>
  );
};
