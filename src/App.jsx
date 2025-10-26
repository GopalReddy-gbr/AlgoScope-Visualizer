import React from "react";
import AlgorithmSelector from "./components/AlgorithmSelector";
import ArrayInputBox from "./components/ArrayInputBox";
import Controls from "./components/Controls";
import Visualizer from "./components/Visualizer";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold mb-6 text-blue-400">AlgoScope</h1>

      <div className="w-full max-w-4xl space-y-4">
        <ArrayInputBox />
        <AlgorithmSelector />
        <Visualizer />
        <Controls />
      </div>
    </div>
  );
}
