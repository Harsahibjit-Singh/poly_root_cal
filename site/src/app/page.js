"use client";

import { useState } from "react";

export default function Home() {
  const [coeffs, setCoeffs] = useState("");
  const [tol, setTol] = useState("0.000001");
  const [maxIter, setMaxIter] = useState("100");
  
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const solvePolynomial = async () => {
    setError("");
    setResult(null);
    setLoading(true);

    try {
      const parsedCoeffs = coeffs.split(',').map(c => parseFloat(c.trim()));
      
      if (parsedCoeffs.some(isNaN)) {
        throw new Error("Invalid coefficients. Please ensure they are comma-separated numbers.");
      }

      const payload = {
        coefficients: parsedCoeffs,
        tol: parseFloat(tol),
        max_iter: parseInt(maxIter, 10)
      };

      const response = await fetch("http://127.0.0.1:8000/api/solve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Server error occurred.");
      }

      if (!data.success) {
        throw new Error(data.message);
      }

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            Polynomial Root Solver
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Auto-bracketing root finder. Enter your polynomial coefficients from highest degree to constant.
          </p>
        </div>

        {/* Input Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
          <div className="space-y-6">
            
            {/* Coefficients Input */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Polynomial Coefficients <span className="text-slate-400 font-normal">(e.g., 1, 0, -1, -2)</span>
              </label>
              <input 
                type="text"
                value={coeffs}
                onChange={(e) => setCoeffs(e.target.value)}
                placeholder="1, 0, -1, -2"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-colors font-mono text-lg text-slate-900"
              />
            </div>

            {/* Parameters Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Tolerance</label>
                <input 
                  type="number"
                  step="0.000001"
                  value={tol}
                  onChange={(e) => setTol(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-colors font-mono text-slate-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Max Iterations</label>
                <input 
                  type="number"
                  value={maxIter}
                  onChange={(e) => setMaxIter(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-colors font-mono text-slate-900"
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
                <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button 
              onClick={solvePolynomial}
              disabled={loading || !coeffs}
              className="w-full bg-indigo-600 text-white rounded-lg px-6 py-4 font-semibold hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Computing...
                </>
              ) : "Calculate Root"}
            </button>
          </div>
        </div>

        {/* Results Section */}
        {result && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* Status Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-sm font-medium text-slate-500 mb-1">Status</p>
                <p className="text-lg font-semibold text-emerald-600">{result.message}</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-sm font-medium text-slate-500 mb-1">Final Root Estimate</p>
                <p className="text-3xl font-bold text-slate-900 font-mono">
                  {result.final_root !== null ? result.final_root : 'N/A'}
                </p>
              </div>
            </div>

            {/* Iterations Table */}
            {result.iterations && result.iterations.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50">
                  <h3 className="font-semibold text-slate-800">Iteration History</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-4">Step</th>
                        <th className="px-6 py-4">Lower Bound (a)</th>
                        <th className="px-6 py-4">Upper Bound (b)</th>
                        <th className="px-6 py-4 text-indigo-600 font-semibold">Root Approx</th>
                        <th className="px-6 py-4">f(root)</th>
                        <th className="px-6 py-4">Error</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-mono text-slate-700">
                      {result.iterations.map((iter) => (
                        <tr key={iter.step} className="hover:bg-slate-50/80 transition-colors">
                          <td className="px-6 py-3 font-sans text-slate-500">{iter.step}</td>
                          <td className="px-6 py-3">{iter.a.toFixed(6)}</td>
                          <td className="px-6 py-3">{iter.b.toFixed(6)}</td>
                          <td className="px-6 py-3 font-bold text-indigo-600 bg-indigo-50/30">{iter.root_approx.toFixed(6)}</td>
                          <td className="px-6 py-3">{iter.f_root.toFixed(6)}</td>
                          <td className="px-6 py-3 text-rose-500">{iter.error.toFixed(6)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}