"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, Circle, Mail, Phone, Calendar, FileText, Sparkles } from "lucide-react";
import { api } from "../lib/api";

// Helper to pick the right icon
const getIcon = (type: string) => {
  switch (type) {
    case "Email": return <Mail className="w-4 h-4 text-blue-500" />;
    case "Call": return <Phone className="w-4 h-4 text-green-500" />;
    case "Meeting": return <Calendar className="w-4 h-4 text-purple-500" />;
    case "Note": return <FileText className="w-4 h-4 text-gray-500" />;
    default: return <FileText className="w-4 h-4 text-gray-500" />;
  }
};

// Helper for the AI Sentiment Badge
const getSentimentColor = (sentiment: string) => {
  switch (sentiment) {
    case "Positive": return "bg-green-100 text-green-800 border-green-200";
    case "Frustrated": return "bg-red-100 text-red-800 border-red-200";
    case "Urgent": return "bg-orange-100 text-orange-800 border-orange-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export default function ActivityTimeline() {
  const [activities, setActivities] = useState<any[]>([]);
  const [crossedOut, setCrossedOut] = useState<Set<number>>(new Set());

  useEffect(() => {
    const loadActivities = async () => {
      try {
        const data = await api.getActivities();
        setActivities(data);
      } catch (error) {
        console.error("Failed to fetch activities:", error);
      }
    };
    loadActivities();
  }, []);

  const toggleCrossOut = (id: number) => {
    setCrossedOut((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-[800px] overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
        <Sparkles className="w-5 h-5 text-indigo-500" />
      </div>

      <div className="space-y-6">
        {activities.map((activity) => {
          const isCrossed = crossedOut.has(activity.id);

          return (
            <div key={activity.id} className="relative flex gap-4">
              {/* The clickable complete circle */}
              <button 
                onClick={() => toggleCrossOut(activity.id)}
                className="mt-1 flex-shrink-0 focus:outline-none"
              >
                {isCrossed ? (
                  <CheckCircle2 className="w-6 h-6 text-gray-300" />
                ) : (
                  <Circle className="w-6 h-6 text-gray-300 hover:text-indigo-500 transition-colors" />
                )}
              </button>

              {/* The Activity Content */}
              <div className={`flex-1 transition-all duration-300 ${isCrossed ? "opacity-50" : "opacity-100"}`}>
                <div className="flex items-center gap-2 mb-1">
                  {getIcon(activity.type)}
                  <span className={`text-sm font-semibold ${isCrossed ? "text-gray-400 line-through" : "text-gray-900"}`}>
                    {activity.type} logged by {activity.rep_name || "System"}
                  </span>
                  
                  {/* AI Sentiment Badge */}
                  {activity.sentiment && activity.sentiment !== "Unanalyzed" && (
                    <span className={`ml-auto text-xs px-2 py-0.5 rounded-full border ${getSentimentColor(activity.sentiment)}`}>
                      {activity.sentiment}
                    </span>
                  )}
                </div>

                <p className={`text-sm ${isCrossed ? "text-gray-400 line-through" : "text-gray-600"}`}>
                  {activity.content}
                </p>

                <div className="mt-2 text-xs text-gray-400 flex items-center gap-2">
                  <span>{new Date(activity.created_at).toLocaleDateString()}</span>
                  {activity.deal_title && (
                    <>
                      <span>•</span>
                      <span className="font-medium text-indigo-600 truncate max-w-[200px]">
                        {activity.deal_title}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        
        {activities.length === 0 && (
          <p className="text-gray-500 text-sm italic">No recent activity found.</p>
        )}
      </div>
    </div>
  );
}