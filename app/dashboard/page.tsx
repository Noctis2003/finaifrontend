'use client';

import { TrendingUp, TrendingDown, BarChart3, AlertCircle, FolderOpen } from 'lucide-react';
import Particles from '@/app/components/Particles';
import Watchlist from '@/app/components/Watchlist';

export default function Dashboard() {
  const marketIndices = [
    { name: 'S&P 500', value: '$5,234', change: '+45.20 (+0.87%)', isPositive: true },
    { name: 'DOW JONES', value: '$41,567', change: '+325.40 (+0.79%)', isPositive: true },
    { name: 'NASDAQ 100', value: '$18,945', change: '+125.30 (+0.67%)', isPositive: true },
  ];

  const watchlist = [
    { symbol: 'TATAMOTORS', name: 'Tata Motors', price: '₹1,007.69', volume: 'Vol: 1.0 Cr', change: '+2.30%', isPositive: true },
    { symbol: 'HDFCBANK', name: 'HDFC Bank', price: '₹1,677.05', volume: 'Vol: 2.1 Cr', change: '-0.18%', isPositive: false },
    { symbol: 'INFY', name: 'Infosys', price: '₹1,536.99', volume: 'Vol: 4.8 Cr', change: '+1.12%', isPositive: true },
    { symbol: 'TCS', name: 'TCS', price: '₹3,690.21', volume: 'Vol: 3.4 Cr', change: '+0.28%', isPositive: true },
    { symbol: 'WIPRO', name: 'Wipro', price: '₹490.34', volume: 'Vol: 1.2 Cr', change: '+1.10%', isPositive: true },
    { symbol: 'ICICIBANK', name: 'ICICI Bank', price: '₹1,251.16', volume: 'Vol: 3.5 Cr', change: '+0.50%', isPositive: true },
    { symbol: 'BHARTIARTL', name: 'Bharti Airtel', price: '₹1,666.98', volume: 'Vol: 1.5 Cr', change: '-0.77%', isPositive: false },
  ];

  const sectors = [
    { name: 'Technology', sentiment: '+59%', color: 'from-blue-500 to-blue-600' },
    { name: 'Banking & Finance', sentiment: '+52%', color: 'from-purple-500 to-purple-600' },
    { name: 'Energy', sentiment: '+51%', color: 'from-red-500 to-red-600' },
    { name: 'Infrastructure', sentiment: '+59%', color: 'from-yellow-500 to-yellow-600' },
    { name: 'Telecom', sentiment: '~44%', color: 'from-orange-500 to-orange-600' },
    { name: 'Diversified', sentiment: '+59%', color: 'from-red-500 to-red-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 relative overflow-hidden">
      <div className="fixed inset-0 z-0">
        <Particles
          particleCount={150}
          particleSpread={8}
          speed={0.05}
          particleColors={['#3b82f6', '#6366f1', '#8b5cf6']}
          moveParticlesOnHover={true}
          particleHoverFactor={0.5}
          alphaParticles={true}
          particleBaseSize={80}
          sizeRandomness={0.8}
          cameraDistance={25}
          disableRotation={false}
          pixelRatio={1}
        />
      </div>
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-white">FinAI</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-slate-400 hover:text-white transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          </button>
          <button className="text-slate-400 hover:text-white transition relative">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <button className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full"></button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-8 max-w-7xl mx-auto relative z-10 pb-24">
        {/* Greeting and Status */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">Good Night 🌙</h2>
            <p className="text-slate-400">Markets Closed</p>
          </div>
          <div className="bg-slate-800 px-4 py-2 rounded-full border border-amber-500 border-opacity-30">
            <span className="text-red-400 font-semibold">● LIVE</span>
          </div>
        </div>

        {/* Market Indices */}
        <section className="mb-8">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Market Indices
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {marketIndices.map((index) => (
              <div key={index.name} className="bg-slate-800 border border-slate-700 rounded-lg p-4 hover:border-slate-600 transition">
                <p className="text-slate-400 text-sm mb-2">{index.name}</p>
                <p className="text-2xl font-bold text-white mb-3">{index.value}</p>
                <div className={`inline-block px-3 py-1 rounded-full text-sm font-bold border ${index.isPositive ? 'bg-slate-900 border-green-500 border-opacity-60 text-green-400' : 'bg-slate-900 border-red-500 border-opacity-60 text-red-400'}`}>
                  {index.isPositive ? <TrendingUp className="w-3 h-3 inline mr-1" /> : <TrendingDown className="w-3 h-3 inline mr-1" />}
                  {index.change}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stock Watchlist - Real-time */}
        <Watchlist />

        {/* Portfolio AI Score */}
        <section className="mb-8">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg p-6 border border-blue-500 border-opacity-30">
            <h3 className="text-lg font-semibold text-white mb-6">PORTFOLIO AI SCORE</h3>
            <div className="flex items-end gap-4 mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold text-white">--</span>
                <span className="text-2xl text-blue-200">/100</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-800 bg-opacity-50 px-3 py-1 rounded-full">
                <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                <span className="text-slate-300 text-sm">awaiting data</span>
              </div>
            </div>
            <p className="text-blue-100 mb-6">Upload and analyse financial documents to get started</p>
            <button 
              onClick={() => window.location.href = '/analyse'}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-2 px-6 rounded-full transition flex items-center gap-2 w-full justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Analyse New Document
            </button>
          </div>
        </section>

        {/* Stats Cards */}
        <section className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 text-center hover:border-slate-600 transition">
            <FolderOpen className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
            <p className="text-3xl font-bold text-white mb-2">0</p>
            <p className="text-slate-400">Docs Analysed</p>
          </div>
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 text-center hover:border-slate-600 transition">
            <BarChart3 className="w-8 h-8 text-blue-400 mx-auto mb-3" />
            <p className="text-3xl font-bold text-white mb-2">0%</p>
            <p className="text-slate-400">Positive Tone</p>
          </div>
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 text-center hover:border-slate-600 transition">
            <AlertCircle className="w-8 h-8 text-orange-400 mx-auto mb-3" />
            <p className="text-3xl font-bold text-white mb-2">0</p>
            <p className="text-slate-400">Identified Risks</p>
          </div>
        </section>

        {/* Recent Analyses */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Recent Analyses</h3>
            <a href="#" className="text-blue-400 hover:text-blue-300 text-sm font-semibold">See All</a>
          </div>
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-12 text-center">
            <FolderOpen className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
            <p className="text-slate-400 mb-4">No analyses yet</p>
            <p className="text-slate-500 text-sm mb-6">Analyse your first financial document to see results here</p>
            <button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-2 px-6 rounded-full transition inline-flex items-center gap-2">
              <span>Start Analysing</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>

        {/* Sector Sentiment */}
        <section className="mb-20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Sector Sentiment</h3>
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded">LIVE</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sectors.map((sector) => (
              <div key={sector.name} className="bg-slate-800 border border-slate-700 rounded-lg p-4 hover:border-slate-600 transition">
                <p className="text-slate-400 text-sm mb-3">{sector.name}</p>
                <div className="flex items-end justify-between">
                  <p className={`text-3xl font-bold bg-gradient-to-r ${sector.color} bg-clip-text text-transparent`}>
                    {sector.sentiment}
                  </p>
                  <div className="flex gap-1">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className={`w-6 h-10 rounded bg-gradient-to-t ${sector.color} opacity-60`}></div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 px-6 py-3 z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-around">
          <button className="flex flex-col items-center gap-1 px-4 py-2 rounded-lg bg-blue-500 bg-opacity-10 border border-blue-500 border-opacity-30 transition">
            <BarChart3 className="w-6 h-6 text-blue-400" />
            <span className="text-xs text-blue-400 font-semibold">Dashboard</span>
          </button>
          <button 
            onClick={() => window.location.href = '/analyse'}
            className="flex flex-col items-center gap-1 px-4 py-2 text-slate-400 hover:text-white transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="text-xs font-semibold">Analyze</span>
          </button>
          <button 
            onClick={() => window.location.href = '/analyse'}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg hover:shadow-xl transition transform hover:scale-110">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
          <button className="flex flex-col items-center gap-1 px-4 py-2 text-slate-400 hover:text-white transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span className="text-xs font-semibold">Insights</span>
          </button>
          <button className="flex flex-col items-center gap-1 px-4 py-2 text-slate-400 hover:text-white transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span className="text-xs font-semibold">Reports</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
