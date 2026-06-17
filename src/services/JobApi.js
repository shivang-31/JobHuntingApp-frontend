import axios from "axios";

export const getAllJobs = () => {
    return axios.get("/api/jobs");
};

export const createJob = (jobData) => {
  return axios.post("/api/jobs", jobData);
};

export const deleteJob = (id) => {
  return axios.delete(`/api/jobs/${id}`);
};

export const getJobById = (id) => {
  return axios.get(`/api/jobs/${id}`);
};

export const updateJob = (id, jobData) => {
  return axios.put(`/api/jobs/${id}`, jobData);
};

export const getStats = () => {
  return axios.get("/api/jobs/stats");
};