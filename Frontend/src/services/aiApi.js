
import axios from "axios";

const aiAPI = axios.create({
  baseURL: "http://localhost:8000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

export const generateLeads = async (userId, sessionId, message) => {
  const response = await aiAPI.post("/chat", {
    user_id: userId,
    session_id: sessionId,
    message,
  });

  return response.data;
};

// Add your actual login token key here.
aiAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Generate email using LangGraph
export const generateEmail = async ({
  user_id,
  session_id,
  message,
}) => {
  const response = await aiAPI.post("/chat", {
    user_id,
    session_id,
    message,
  });

  return response.data;
};

// Approve or reject generated email
export const decideApproval = async ({
  session_id,
  decision,
}) => {
  const response = await aiAPI.post("/approval", {
    session_id,
    decision,
  });

  return response.data;
};

