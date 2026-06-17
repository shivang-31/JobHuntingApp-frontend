import axios from "axios";
import { API_URL } from "../config/api";

const api = axios.create({
  baseURL: API_URL,
});

export const getAllJobs = () => {
  return api.get("/api/jobs");
};

export const createJob = (jobData) => {
  return api.post("/api/jobs", jobData);
};

export const deleteJob = (id) => {
  return api.delete(`/api/jobs/${id}`);
};

export const getJobById = (id) => {
  return api.get(`/api/jobs/${id}`);
};

export const updateJob = (id, jobData) => {
  return api.put(`/api/jobs/${id}`, jobData);
};

export const getStats = () => {
  return api.get("/api/jobs/stats");
};