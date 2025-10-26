export default function ArrayInputBox() {
  return (
    <div className="flex items-center space-x-2">
      <input
        type="text"
        placeholder="Enter numbers, e.g., 5,2,9,1"
        className="w-full px-3 py-2 rounded-lg text-black"
      />
      <button className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700">
        Submit
      </button>
    </div>
  );
}
