function App() {
  return (
    <div className="space-y-8 p-4">
        
      <div className="p-4 max-w-xs mx-auto border rounded-xl shadow">
        <header className="h-12 bg-gray-200 mb-4 rounded" />
        <main className="h-40 bg-gray-100 rounded" />
      </div>

      <div className="p-6 max-w-md mx-auto border rounded-xl shadow grid grid-cols-3 gap-4">
        <aside className="col-span-1 bg-gray-200 h-40 rounded" />
        <main className="col-span-2 bg-gray-100 h-40 rounded" />
      </div>

      <div className="p-8 max-w-4xl mx-auto border rounded-xl shadow grid grid-cols-4 gap-4">
        <aside className="col-span-1 bg-gray-200 h-60 rounded" />
        <section className="col-span-3 bg-gray-100 h-60 rounded" />
      </div>
    </div>
  );
}

export default App;
