import { Button } from "@/components/ui/button";
import { NodeContext } from "@/context/NodeContext";
import { PlusIcon } from "lucide-react";
import { useContext } from "react";

export const Header = () => {
  const { addNode } = useContext(NodeContext);

  return (
    <header className="flex justify-between items-center sticky top-0 bg-background w-full h-[64px] px-4 z-50">
      <p className="text-sm font-semibold">Workflow Builder</p>
      <Button variant="purple" onClick={addNode}>
        <PlusIcon />
        Add Node
      </Button>
    </header>
  );
};
