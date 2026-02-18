import { Edges } from "@/components/edges";
import { Header } from "@/components/header";
import { Node } from "@/components/node";
import {
  NodeProvider,
  NodeContext,
  NODE_HEIGHT,
} from "@/context/NodeContext";
import { useContext, useEffect } from "react";

function WorkflowCanvas() {
  const { nodes } = useContext(NodeContext);
  const lastNode = nodes[nodes.length - 1];

  useEffect(() => {
    if (nodes.length > 1) {
      document
        .querySelector(`[data-node-id="${lastNode?.id}"]`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [nodes.length, lastNode?.id]);

  return (
    <div
      className="relative w-full"
      style={{ minHeight: lastNode ? lastNode.y + NODE_HEIGHT + 200 : 800 }}
    >
      <Edges nodes={nodes} />
      {nodes.map((node) => (
        <Node key={node.id} node={node} />
      ))}
    </div>
  );
}

function App() {
  return (
    <NodeProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <div
          className="h-screen w-screen overflow-auto bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-size-[16px_16px] relative flex-1 min-h-0"
        >
          <WorkflowCanvas />
        </div>
      </div>
    </NodeProvider>
  );
}

export default App;
