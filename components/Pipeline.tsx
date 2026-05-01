"use client";

import { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { Building2, DollarSign, Sparkles } from "lucide-react";
import { api } from "../lib/api";
import AICopilotModal from "./AICopilotModal";

const STAGES = [
  "Prospecting",
  "Discovery",
  "Proposal",
  "Negotiation",
  "Closed_Won",
  "Closed_Lost",
];

export default function Pipeline() {
  const [deals, setDeals] = useState<any[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  // --- AI MODAL STATE ---
  const [modalOpen, setModalOpen] = useState(false);
  const [activeDealId, setActiveDealId] = useState<number | null>(null);
  const [activeDealTitle, setActiveDealTitle] = useState("");

  // Load data from the FastAPI backend
  useEffect(() => {
    setIsMounted(true);
    const loadDeals = async () => {
      try {
        const data = await api.getDeals();
        setDeals(data);
      } catch (error) {
        console.error("Failed to fetch deals:", error);
      }
    };
    loadDeals();
  }, []);

  // Handle the drag and drop physics
  const onDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    // 1. Optimistically update the UI instantly so it feels snappy
    const updatedDeals = Array.from(deals);
    const draggedDealIndex = updatedDeals.findIndex((d) => d.id.toString() === draggableId);
    
    if (draggedDealIndex > -1) {
      updatedDeals[draggedDealIndex].stage = destination.droppableId;
      setDeals(updatedDeals);
      
      // 2. Fire the save command to the backend in the background
      try {
        await api.updateDealStage(parseInt(draggableId), destination.droppableId);
      } catch (error) {
        console.error("Failed to save stage to database:", error);
      }
    }
  };

  // Next.js Hydration fix for Drag and Drop
  if (!isMounted) return null;

  return (
    <div className="mt-8">
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-6 overflow-x-auto pb-4">
          {STAGES.map((stage) => {
            const columnDeals = deals.filter((deal) => deal.stage === stage);

            return (
              <div key={stage} className="flex-shrink-0 w-80 bg-gray-100 rounded-lg p-4 flex flex-col">
                <h3 className="font-semibold text-gray-700 mb-4 flex justify-between items-center">
                  {stage.replace("_", " ")}
                  <span className="bg-gray-200 text-gray-600 text-xs py-1 px-2 rounded-full">
                    {columnDeals.length}
                  </span>
                </h3>

                <Droppable droppableId={stage}>
                  {(provided) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className="flex-1 min-h-[200px]"
                    >
                      {columnDeals.map((deal, index) => (
                        <Draggable key={deal.id} draggableId={deal.id.toString()} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`bg-white p-4 rounded-md shadow-sm border border-gray-200 mb-3 transition-shadow ${
                                snapshot.isDragging ? "shadow-lg ring-2 ring-blue-500 ring-opacity-50" : ""
                              }`}
                            >
                              <h4 className="font-medium text-gray-900 mb-2">{deal.title}</h4>
                              
                              <div className="flex items-center text-sm text-gray-500 mb-2">
                                <Building2 className="w-4 h-4 mr-2 text-gray-400" />
                                {deal.account_name || `Account ID: ${deal.account_id}`}
                              </div>
                              
                              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                                <div className="flex items-center text-sm font-semibold text-green-600">
                                  <DollarSign className="w-4 h-4 mr-1" />
                                  {deal.amount.toLocaleString()}
                                </div>
                                
                                {/* The AI Trigger Button */}
                                <button
                                  onClick={() => {
                                    setActiveDealId(deal.id);
                                    setActiveDealTitle(deal.title);
                                    setModalOpen(true);
                                  }}
                                  className="flex items-center justify-center p-1.5 bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white rounded-md transition-colors"
                                  title="Ask AI Copilot"
                                >
                                  <Sparkles className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
        </div>
      </DragDropContext>

      {/* Render the Modal outside of the DragDrop context */}
      <AICopilotModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        dealId={activeDealId}
        dealTitle={activeDealTitle}
      />
    </div>
  );
}