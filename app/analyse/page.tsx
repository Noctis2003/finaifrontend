'use client';

import { useState, useRef } from 'react';
import { Upload, Loader2, CheckCircle2, AlertCircle, Send, FileText } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  context?: any[];
}

export default function AnalysePage() {
  // Upload States
  const [file, setFile] = useState<File | null>(null);
  const [pastedText, setPastedText] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  
  // Chat States
  const [query, setQuery] = useState('');
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const [chatLoading, setChatLoading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const BASE_URL = 'https://fastapi-backend-668165738755.europe-west1.run.app/'; // Target FastAPI Backend Address

  // --- UPLOAD HANDLERS ---
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) setFile(droppedFile);
  };

  const handleAnalyse = async () => {
    setUploadLoading(true);
    setStatus(null);

    try {
      if (file) {
        const formData = new FormData();
        formData.append('file', file);

        const res = await fetch(`${BASE_URL}/api/upload`, {
          method: 'POST',
          body: formData,
        });

        if (!res.ok) throw new Error('Failed to upload file.');

        setStatus({
          type: 'success',
          message: `Successfully uploaded "${file.name}"! It has been processed into the vector database.`,
        });
        setFile(null);

      } else if (pastedText.trim()) {
        const res = await fetch(`${BASE_URL}/api/ingest`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: pastedText, file_path: null }),
        });

        if (!res.ok) throw new Error('Failed to ingest text.');

        const data = await res.json();
        setStatus({
          type: 'success',
          message: `Text ingestion successful! Document IDs: ${data.doc_ids?.join(', ') || 'N/A'}`,
        });
        setPastedText('');
      }
    } catch (error: any) {
      setStatus({ type: 'error', message: error.message || 'Pipeline error.' });
    } finally {
      setUploadLoading(false);
    }
  };

  // --- CHAT ENDPOINT HANDLER ---
  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || chatLoading) return;

    const userMessage = query.trim();
    setQuery('');
    setChatHistory((prev) => [...prev, { role: 'user', content: userMessage }]);
    setChatLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ query: userMessage }),
      });

      if (!res.ok) throw new Error('Failed to get a response from the AI assistant.');

      const data = await res.json();
      
      setChatHistory((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: data.answer,
          context: data.context_used, // Saving references retrieved by RAG
        },
      ]);
    } catch (error: any) {
      setChatHistory((prev) => [
        ...prev,
        { role: 'assistant', content: `⚠️ Error: ${error.message || 'Could not reach server.'}` },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-950 to-slate-900 p-8 text-slate-100">
      <div className="max-w-3xl mx-auto space-y-12">
        
        {/* Document Ingestion Section */}
        <section>
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">1. Knowledge Base Ingestion</h1>
            <p className="text-slate-400 text-sm">Upload context files or paste source text into the system store.</p>
          </div>

          {status && (
            <div className={`mb-6 p-4 rounded-lg border flex items-center gap-3 ${
              status.type === 'success' ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-red-500/10 border-red-500/30 text-red-400'
            }`}>
              {status.type === 'success' ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
              <p className="text-sm">{status.message}</p>
            </div>
          )}

          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-lg p-8 text-center mb-6 transition-all cursor-pointer ${
              dragActive ? 'border-blue-500 bg-blue-500/10' : 'border-slate-700 bg-slate-900/50 hover:border-slate-600'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) setFile(f); }}
              accept=".pdf,.docx,.txt,.csv"
              className="hidden"
            />
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <Upload className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-sm">Click or drag file to upload</p>
                <p className="text-slate-500 text-xs mt-1">PDF, DOCX, TXT, CSV up to 50MB</p>
              </div>
            </div>
            {file && (
              <div className="mt-4 p-2 bg-blue-500/10 border border-blue-500/20 text-xs rounded text-blue-400" onClick={e => e.stopPropagation()}>
                Selected: {file.name}
              </div>
            )}
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-slate-800"></div>
            <span className="text-slate-600 text-xs">OR</span>
            <div className="flex-1 h-px bg-slate-800"></div>
          </div>

          <div>
            <textarea
              value={pastedText}
              onChange={(e) => setPastedText(e.target.value)}
              disabled={!!file}
              placeholder={file ? "Clear file selection to parse text raw..." : "Paste textual data directly here..."}
              className="w-full h-32 bg-slate-900/50 border border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500 transition-all resize-none disabled:opacity-30"
            />
          </div>

          <button
            onClick={handleAnalyse}
            disabled={uploadLoading || (!file && !pastedText.trim())}
            className="w-full mt-4 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 font-medium text-sm rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {uploadLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            {uploadLoading ? 'Ingesting Data...' : 'Commit to Knowledge Base'}
          </button>
        </section>

        <hr className="border-slate-800" />

        {/* AI Agent Chat Interface Section */}
        <section className="space-y-4">
          <div>
            <h2 className="text-3xl font-bold mb-2">2. Query Assistant (RAG Pipeline)</h2> 
            <p className="text-slate-400 text-sm">Ask questions down below. The model automatically pulls from your context database to build answers.</p>
          </div>

          {/* Chat Logs Box */}
          <div className="w-full bg-slate-900/40 border border-slate-800 rounded-xl h-96 overflow-y-auto p-4 space-y-4 flex flex-col">
            {chatHistory.length === 0 ? (
              <div className="text-center text-slate-600 my-auto text-sm">
                No active session queries. Input a prompt below to cross-examine loaded records.
              </div>
            ) : (
              chatHistory.map((msg, i) => (
                <div key={i} className={`flex flex-col max-w-[85%] ${msg.role === 'user' ? 'self-end items-end' : 'self-start items-start'}`}>
                  <div className={`p-3 text-sm rounded-lg overflow-hidden ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-slate-800 text-slate-100 rounded-bl-none prose prose-invert prose-sm max-w-none'}`}>
                    {msg.role === 'assistant' ? (
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    ) : (
                      msg.content
                    )}
                  </div>
                  
                  {/* RAG Context Accompanying Inspector */}
                  {msg.context && msg.context.length > 0 && (
                    <div className="mt-2 w-full space-y-1.5">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 flex items-center gap-1">
                        <FileText className="w-3 h-3" /> Grounding Sources ({msg.context.length})
                      </span>
                      {msg.context.map((ctx: any, idx: number) => (
                        <div key={idx} className="bg-slate-900/80 border border-slate-800/60 p-2 rounded text-[11px] text-slate-400">
                          <p className="italic font-serif">"{ctx.document || ctx.text}"</p>
                          <div className="mt-1 flex gap-3 text-[10px] text-slate-500 font-mono">
                            <span>Src: {ctx.metadata?.source || 'api_text'}</span>
                            {ctx.distance !== undefined && <span>Distance: {Number(ctx.distance).toFixed(4)}</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
            {chatLoading && (
              <div className="self-start flex items-center gap-2 bg-slate-800/50 p-3 rounded-lg text-xs text-slate-400">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-500" />
                Pipeline exploring vectors...
              </div>
            )}
          </div>

          {/* Message Prompt Input bar */}
          <form onSubmit={handleChatSubmit} className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask anything about the system context... (e.g. 'Who is Manjot')"
              disabled={chatLoading}
              className="flex-1 bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-all disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={chatLoading || !query.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 p-2.5 text-white rounded-lg transition-colors flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>

      </div>
    </div>
  );
}
