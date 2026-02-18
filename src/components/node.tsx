import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircleQuestionMark } from "lucide-react";
import { NODE_WIDTH, type NodeData } from "@/context/NodeContext";

interface NodeProps {
  node: NodeData;
}

export const Node = ({ node }: NodeProps) => (
  <div
    data-node-id={node.id}
    className="absolute"
    style={{ left: node.x, top: node.y, width: NODE_WIDTH }}
  >
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 size-4 rounded-full bg-white border-2 border-purple pointer-events-none" />

      <Card className="w-full flex flex-col gap-3 pt-3 pb-6 rounded-xl border border-border">
        <CardHeader className="h-9 gap-3 border-b border-border px-3 pb-3">
          <div className="flex items-center gap-3 flex-row">
            <MessageCircleQuestionMark />
            <CardTitle>{node.title}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="text-sm">{node.description}</CardContent>
      </Card>
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-10 size-4 rounded-full bg-white border-2 border-purple pointer-events-none" />
    </div>
);
