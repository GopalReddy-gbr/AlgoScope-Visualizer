export default function AlgorithmSelector() {
  return (
    <div className="flex justify-center">
      <select className="px-4 py-2 rounded-lg text-black">
        <option>Bubble Sort</option>
        <option>Merge Sort</option>
        <option>Quick Sort</option>
        <option>Binary Search</option>
        <option>Linear Search</option>
      </select>
    </div>
  );
}
