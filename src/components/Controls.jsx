export default function Controls() {
  return (
    <div className="flex justify-center space-x-4 mt-4">
      <button className="px-4 py-2 bg-green-600 rounded-lg hover:bg-green-700">Play</button>
      <button className="px-4 py-2 bg-yellow-500 rounded-lg hover:bg-yellow-600">Pause</button>
      <button className="px-4 py-2 bg-red-600 rounded-lg hover:bg-red-700">Reset</button>
    </div>
  );
}
