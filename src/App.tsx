import { ReactFlow, ReactFlowProvider, type Node, type Edge } from "reactflow";
import "reactflow/dist/style.css";

export default function App() {
  const nodes: Node[] = [
    { id: '1', position: { x: 0, y: 0 }, data: { label: 'Parent' } },
    { id: '2', position: { x: 200, y: 200 }, data: { label: 'Child' } },
  ];

  const edges: Edge[] = [
    { id: 'e1-2', source: '1', target: '2' }
  ];

  return (
    <div className="w-screen h-screen bg-gray-100">
      <ReactFlowProvider>
        <ReactFlow nodes={nodes} edges={edges} fitView />
      </ReactFlowProvider>
    </div>
  );
}
