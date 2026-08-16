/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Shield, ExternalLink, CreditCard, Loader2, KeyRound, AlertTriangle, CheckCircle2 } from 'lucide-react';

const API_KEY_STORAGE = 'gemini_api_key';

interface ApiKeyModalProps {
  onKeySelected: () => void;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ onKeySelected }) => {
  const [apiKey, setApiKey] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState('');

  const handleSaveKey = async () => {
    if (!apiKey.trim()) {
      setError('Please enter a valid API key');
      return;
    }

    setIsConnecting(true);
    setError('');

    try {
      // Save to localStorage
      localStorage.setItem(API_KEY_STORAGE, apiKey.trim());
      
      // Brief delay to ensure storage is committed
      await new Promise(resolve => setTimeout(resolve, 300));
      
      onKeySelected();
    } catch (e) {
      console.error("Failed to save API key", e);
      setError('Failed to save API key. Please try again.');
      setIsConnecting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isConnecting) {
      handleSaveKey();
    }
  };

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-slate-950/95 backdrop-blur-xl p-4">
      <div className="w-full max-w-md relative overflow-hidden glass-panel rounded-3xl border border-violet-500/30 shadow-[0_0_50px_rgba(139,92,246,0.2)] animate-in fade-in zoom-in-95 duration-300">
        
        {/* Decorative Background */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-violet-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        <div className="p-8 relative z-10 flex flex-col items-center text-center space-y-6">
          
          <div className="w-16 h-16 bg-slate-900/50 rounded-2xl flex items-center justify-center border border-violet-500/30 shadow-xl">
             <KeyRound className="w-8 h-8 text-violet-400" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white font-sans">Enter Gemini API Key</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Paste your Google AI Studio API key to enable <span className="text-slate-200 font-semibold">Image Generation</span> and analysis features.
            </p>
          </div>

          <div className="w-full space-y-3">
            <div className="relative">
              <input
                type="password"
                value={apiKey}
                onChange={(e) => {
                  setApiKey(e.target.value);
                  setError('');
                }}
                onKeyDown={handleKeyDown}
                placeholder="AIza..."
                disabled={isConnecting}
                className="w-full px-4 py-3 bg-slate-900/80 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all font-mono text-sm disabled:opacity-50"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-400 text-xs">
                <AlertTriangle className="w-4 h-4" />
                <span>{error}</span>
              </div>
            )}

            <button 
              onClick={handleSaveKey}
              disabled={isConnecting || !apiKey.trim()}
              className="w-full py-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 border border-white/10 hover:border-violet-400/50 text-white rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isConnecting ? (
                  <>
                      <Loader2 className="w-5 h-5 animate-spin" /> Saving...
                  </>
              ) : (
                  <>
                      <CheckCircle2 className="w-5 h-5" /> Save & Continue
                  </>
              )}
            </button>
          </div>

          <div className="w-full p-4 bg-violet-500/10 border border-violet-500/20 rounded-xl flex items-start gap-3 text-left">
             <Shield className="w-5 h-5 text-violet-400 flex-shrink-0 mt-0.5" />
             <div className="space-y-1">
                 <p className="text-xs font-bold text-violet-200 uppercase tracking-wider">Free Tier Available</p>
                 <p className="text-xs text-violet-200/70 leading-relaxed">
                     You can get a free API key from <strong>Google AI Studio</strong>. Free tier has rate limits but works for basic usage.
                 </p>
             </div>
          </div>

          <div className="pt-4 border-t border-white/5 w-full flex flex-col gap-2">
             <a 
                href="https://aistudio.google.com/apikey" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 transition-colors font-mono"
             >
                Get Free API Key <ExternalLink className="w-3 h-3" />
             </a>
             <a 
                href="https://ai.google.dev/gemini-api/docs/billing" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors font-mono"
             >
                View Billing Documentation <ExternalLink className="w-3 h-3" />
             </a>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ApiKeyModal;
