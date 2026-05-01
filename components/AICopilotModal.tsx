"use client";

import { useState, useEffect } from "react";
import { X, Sparkles, Loader2, Bot } from "lucide-react";
import { api } from "../lib/api";

interface AICopilotModalProps {
  isOpen: boolean;
  onClose: () => void;
  dealId: number | null;
  dealTitle: string;
}

export default function AICopilotModal({ isOpen, onClose, dealId, dealTitle }: AICopilotModalProps) {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Only run the AI fetch if the modal is open and we have a specific deal
    if (isOpen && dealId) {
      setLoading(true);
      setAdvice(null);
      
      api.getDealCopilot(dealId)
        .then((data) => {
          setAdvice(data.ai_advice);
        })
        .catch((err) => {
          console.error("Failed to fetch AI advice:", err);
          setAdvice("Error: Could not connect to the AI brain. Make sure your FastAPI backend is running.");
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [isOpen, dealId]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-indigo-600 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white">
            <Sparkles className="w-5 h-5 text-indigo-200" />
            <h3 className="font-semibold">AI Sales Copilot</h3>
          </div>
          <button onClick={onClose} className="text-indigo-200 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-4 pb-4 border-b border-gray-100">
            <p className="text-sm text-gray-500 font-medium">Analyzing Deal:</p>
            <p className="text-lg font-semibold text-gray-900">{dealTitle}</p>
          </div>

          <div className="min-h-[120px] flex flex-col justify-center">
            {loading ? (
              <div className="flex flex-col items-center justify-center text-indigo-600 gap-3">
                <Loader2 className="w-8 h-8 animate-spin" />
                <p className="text-sm font-medium animate-pulse">Analyzing deal history and sentiment...</p>
              </div>
            ) : (
              <div className="flex gap-4 items-start">
                <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600 mt-1 flex-shrink-0">
                  <Bot className="w-5 h-5" />
                </div>
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {advice}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 flex justify-end">
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Close Advice
          </button>
        </div>

      </div>
    </div>
  );
}