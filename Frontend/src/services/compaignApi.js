
import axios from "axios";

export const campaignAPI = axios.create({
  baseURL: "http://localhost:5000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getCampaigns = async () => {
  const response = await campaignAPI.get("/compains");
  return response.data.data;
};

export const getCampaign = async (id) => {
  const response = await campaignAPI.get(`/compain/${id}`);
  return response.data.data;
};

export const addCampaign = async (campaign) => {
  const response = await campaignAPI.post(
    "/addcompain",
    campaign
  );
  return response.data;
};

export const deleteCampaign = async (id) => {
  const response = await campaignAPI.delete(
    `/removecompain/${id}`
  );
  return response.data;
};
