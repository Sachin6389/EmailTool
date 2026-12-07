
import axios from "axios";

export const leadAPI = axios.create({
  baseURL: "http://localhost:5000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getLeads = async () => {
  const response = await leadAPI.get("/leads");
  return response.data.data;
};

export const getLead = async (id) => {
  const response = await leadAPI.get(`/lead/${id}`);
  return response.data.data;
};

export const addLead = async (lead) => {
  const response = await leadAPI.post("/addlead", lead);
  return response.data;
};

export const updateLead = async (id, lead) => {
  const response = await leadAPI.put(`/updatelead/${id}`, lead);
  return response.data;
};

export const deleteLead = async (id) => {
  const response = await leadAPI.delete(`/removelead/${id}`);
  return response.data;
};
