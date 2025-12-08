import React, { useEffect, useState } from "react";

export default function CoinFlipApp() {
  const [logs, setLogs] = useState([]);
  const [isFair, setIsFair] = useState(true);
  const [lastResult, setLastResult] = useState(null);

  const scores = logs.reduce(
    (a, l) => {
      if (l.winner === "Misha") a.m++;
      if (l.winner === "Grisha") a.g++;
      return a;
    },
    { m: 0, g: 0 }
  );

  function flipCoin() {
    const p = isFair ? 0.5 : 0.7;
    const isHeads = Math.random() < p;
    const result = isHeads ? "Heads" : "Tails";
    const winner = isHeads ? "Misha" : "Grisha";
    const now = new Date();
    const entry = { id: logs.length + 1, time: now.toLocaleString(), result, winner };
    setLastResult(result);
    setLogs([entry, ...logs]);
  }

  const bgClass = lastResult === "Heads" ? "bg-green-50" : lastResult === "Tails" ? "bg-blue-50" : "bg-white";

  return (
    <div className={`min-h-screen p-6 ${bgClass}`}>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-xl font-bold mb-4">Misha vs Grisha</h1>
        <div className="flex justify-between mb-4">
          <div>Misha: {scores.m}</div>
          <div>
            <label className="mr-2">Fair</label>
            <input type="checkbox" checked={isFair} onChange={e=>setIsFair(e.target.checked)} />
            <button onClick={flipCoin} className="ml-3 px-3 py-1 bg-indigo-600 text-white rounded">Flip</button>
          </div>
          <div>Grisha: {scores.g}</div>
        </div>
        <div className="mb-4">{lastResult ? `Result: ${lastResult}` : "No flips yet"}</div>
        <table className="min-w-full text-sm">
          <thead><tr><th>#</th><th>Time</th><th>Result</th><th>Winner</th></tr></thead>
          <tbody>
            {logs.map(l=>(
              <tr key={l.id}>
                <td>{l.id}</td><td>{l.time}</td><td>{l.result}</td><td>{l.winner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}