'use client';

import React, { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Key, Copy, Check, Trash2, Plus, Code } from 'lucide-react';

export default function ApiView() {
  const { apiKeys, createApiKey, deleteApiKey, addToast } = useStore();
  const [newKeyName, setNewKeyName] = useState('');
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);
  const [activeLangTab, setActiveLangTab] = useState<'curl' | 'node' | 'python'>('curl');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;
    createApiKey(newKeyName.trim());
    setNewKeyName('');
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKeyId(id);
    addToast('API key copied to clipboard!', 'success');
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  const handleCopyCode = (text: string) => {
    navigator.clipboard.writeText(text);
    addToast('Code snippet copied!', 'success');
  };

  const codeSnippets = {
    curl: `curl -X POST https://api.watermark-remover.ai/v1/remove-watermark \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "video_url": "https://yoursite.com/assets/video.mp4",
    "model": "Logo Removal",
    "export_quality": "1080P",
    "mask_regions": [
      { "type": "rect", "x": 100, "y": 80, "w": 200, "h": 50 }
    ]
  }'`,
    node: `const fetch = require('node-fetch');

const options = {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    video_url: 'https://yoursite.com/assets/video.mp4',
    model: 'Logo Removal',
    export_quality: '1080P',
    mask_regions: [{ type: 'rect', x: 100, y: 80, w: 200, h: 50 }]
  })
};

fetch('https://api.watermark-remover.ai/v1/remove-watermark', options)
  .then(res => res.json())
  .then(json => console.log(json))
  .catch(err => console.error(err));`,
    python: `import requests

url = "https://api.watermark-remover.ai/v1/remove-watermark"

headers = {
    "Authorization": "Bearer YOUR_API_KEY",
    "Content-Type": "application/json"
}

payload = {
    "video_url": "https://yoursite.com/assets/video.mp4",
    "model": "Logo Removal",
    "export_quality": "1080P",
    "mask_regions": [
        { "type": "rect", "x": 100, "y": 80, "w": 200, "h": 50 }
    ]
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())`
  };

  return (
    <div className="grow p-6 space-y-6 overflow-y-auto">
      {/* Title */}
      <div>
        <h2 className="text-xl font-bold text-white">Developer API</h2>
        <p className="text-xs text-zinc-500 mt-1">Integrate watermark and subtitle removal features natively into your workflows.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Columns: API Keys Management & Reference */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* API Keys Panel */}
          <div className="glass-panel border border-white/5 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Key className="w-4.5 h-4.5 text-neon-purple" />
              Manage API Keys
            </h3>
            
            <form onSubmit={handleCreate} className="flex gap-2">
              <input
                type="text"
                placeholder="Key Description (e.g. staging_server)"
                value={newKeyName}
                onChange={(e) => setNewKeyName(e.target.value)}
                className="grow p-2.5 glass-input text-xs"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-neon-purple text-white font-bold text-xs hover:opacity-90 neon-glow-purple flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Generate
              </button>
            </form>

            <div className="space-y-2 mt-2">
              {apiKeys.length > 0 ? (
                apiKeys.map((k) => (
                  <div key={k.id} className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-white">{k.name}</p>
                      <p className="text-[10px] font-mono text-zinc-500 mt-0.5">{k.key.substring(0, 16)}...</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCopy(k.id, k.key)}
                        className="p-2 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                      >
                        {copiedKeyId === k.id ? <Check className="w-4 h-4 text-lime-green" /> : <Copy className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => deleteApiKey(k.id)}
                        className="p-2 rounded-lg hover:bg-red-500/10 text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-zinc-500 text-center py-4">No active API keys found</p>
              )}
            </div>
          </div>

          {/* Endpoint Reference */}
          <div className="glass-panel border border-white/5 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-white">Endpoint Details</h3>
            
            <div className="space-y-4 text-xs">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded bg-[#10b981]/25 text-[#10b981] font-mono font-bold">
                  POST
                </span>
                <span className="font-mono text-white text-xs select-all">
                  /api/remove-watermark
                </span>
              </div>
              <p className="text-zinc-400 leading-relaxed font-light">
                Submit raw video URLs alongside target pixel bounding masks to restore frames asynchronously. Returns a jobId for progress polling.
              </p>
              
              <div className="h-px bg-white/5" />

              {/* Request Details */}
              <div className="space-y-2">
                <h4 className="font-semibold text-zinc-300">Request Headers</h4>
                <div className="font-mono text-[10px] bg-charcoal border border-white/5 rounded-lg p-2.5 text-zinc-400 space-y-1">
                  <div>Authorization: Bearer &lt;YOUR_API_KEY&gt;</div>
                  <div>Content-Type: application/json</div>
                </div>
              </div>

              {/* Response Schema */}
              <div className="space-y-2">
                <h4 className="font-semibold text-zinc-300">Response Object</h4>
                <div className="font-mono text-[10px] bg-charcoal border border-white/5 rounded-lg p-2.5 text-zinc-400">
                  <pre>{`{
  "status": "processing",
  "download_url": "https://api.watermark-remover.ai/downloads/restored_192.mp4",
  "processing_time": "12.4s"
}`}</pre>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Code Playground Sandbox */}
        <div className="glass-panel border border-white/5 rounded-2xl p-5 flex flex-col justify-between h-[450px] lg:h-auto">
          <div className="space-y-4 grow flex flex-col">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <Code className="w-4 h-4 text-lime-green" />
                Request Sandbox
              </h3>
              <button 
                onClick={() => handleCopyCode(codeSnippets[activeLangTab])}
                className="text-[10px] text-neon-purple hover:underline cursor-pointer font-mono"
              >
                Copy Code
              </button>
            </div>

            {/* Language Selector Toggles */}
            <div className="flex rounded-lg overflow-hidden border border-white/5 bg-charcoal p-0.5 self-start">
              <button
                onClick={() => setActiveLangTab('curl')}
                className={`px-3 py-1.5 text-[10px] font-mono rounded font-semibold transition-all cursor-pointer ${
                  activeLangTab === 'curl' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'
                }`}
              >
                cURL
              </button>
              <button
                onClick={() => setActiveLangTab('node')}
                className={`px-3 py-1.5 text-[10px] font-mono rounded font-semibold transition-all cursor-pointer ${
                  activeLangTab === 'node' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'
                }`}
              >
                Node.js
              </button>
              <button
                onClick={() => setActiveLangTab('python')}
                className={`px-3 py-1.5 text-[10px] font-mono rounded font-semibold transition-all cursor-pointer ${
                  activeLangTab === 'python' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'
                }`}
              >
                Python
              </button>
            </div>

            {/* Code Highlight Box */}
            <div className="grow bg-charcoal border border-white/5 rounded-xl p-4 overflow-y-auto max-h-[300px] lg:max-h-none font-mono text-[10px] text-zinc-400">
              <pre className="whitespace-pre-wrap">{codeSnippets[activeLangTab]}</pre>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
