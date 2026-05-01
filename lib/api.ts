const API_BASE_URL = "http://localhost:8000/api";

export const api = {
  // --- ACCOUNTS ---
  getAccounts: async () => {
    const res = await fetch(`${API_BASE_URL}/accounts`);
    return res.json();
  },

  // --- CONTACTS ---
  getContacts: async () => {
    const res = await fetch(`${API_BASE_URL}/contacts`);
    return res.json();
  },
  
  // --- DEALS ---
  getDeals: async () => {
    const res = await fetch(`${API_BASE_URL}/deals`);
    return res.json();
  },

  updateDealStage: async (dealId: number, newStage: string) => {
    const res = await fetch(`${API_BASE_URL}/deals/${dealId}/stage`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage: newStage }),
    });
    return res.json();
  },

  // --- ACTIVITIES & AI ---
  getActivities: async () => {
    const res = await fetch(`${API_BASE_URL}/activities`);
    return res.json();
  },
  
  logActivity: async (data: any) => {
    const res = await fetch(`${API_BASE_URL}/activities`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // --- AI COPILOT ---
  getDealCopilot: async (dealId: number) => {
    const res = await fetch(`${API_BASE_URL}/deals/${dealId}/copilot`);
    return res.json();
  },

  // --- AI LEAD SCORING ---
  scoreLead: async (data: { name: string; industry: string; description: string }) => {
    const res = await fetch(`${API_BASE_URL}/leads/score`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  }
};