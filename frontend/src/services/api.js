import axios from 'axios';

const API = axios.create({
  baseURL: 'https://incident-pulse-9sm0.onrender.com/api',
});

export const fetchIncidents = (params) => API.get('/incidents', { params });
export const createIncident = (data) => API.post('/incidents', data);
export const updateIncident = (id, data) => API.patch(`/incidents/${id}`, data);
export const deleteIncident = (id) => API.delete(`/incidents/${id}`);