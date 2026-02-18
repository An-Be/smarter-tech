import { createContext, useCallback, useState } from "react";

export interface NodeData {
  id: string;
  title: string;
  description: string;
  x: number;
  y: number;
  parentId: string | null;
}

export const NODE_WIDTH = 295;
export const NODE_HEIGHT = 124;
export const GAP_BETWEEN_NODES = 124;
export const CONNECTOR_OFFSET = 8;

const INITIAL_NODE: NodeData = {
  id: "1",
  title: "Node 1",
  description:
    "What Percentage does the plan cover for co-insurance on diagnostic lab services?",
  x: 606,
  y: 120,
  parentId: null,
};

interface NodeContextType {
  nodes: NodeData[];
  addNode: () => void;
  removeNode: (id: string) => void;
}

export const NodeContext = createContext<NodeContextType>({
  nodes: [INITIAL_NODE],
  addNode: () => {},
  removeNode: () => {},
});

export const NodeProvider = ({ children }: { children: React.ReactNode }) => {
  const [nodes, setNodes] = useState<NodeData[]>([INITIAL_NODE]);

  const addNode = useCallback(() => {
    setNodes((prev) => {
      const lastNode = prev[prev.length - 1];
      const newY = lastNode.y + NODE_HEIGHT + GAP_BETWEEN_NODES;
      const newNode: NodeData = {
        id: crypto.randomUUID(),
        title: `Node ${prev.length + 1}`,
        description: "How much is the co-insurance for diagnostic lab services?",
        x: lastNode.x,
        y: newY,
        parentId: lastNode.id,
      };
      return [...prev, newNode];
    });
  }, []);

  const removeNode = useCallback((id: string) => {
    setNodes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return (
    <NodeContext.Provider value={{ nodes, addNode, removeNode }}>
      {children}
    </NodeContext.Provider>
  );
};
