import axios from 'axios';
import { API_BASE_URL } from '../config.js';

const API_BASE = `${API_BASE_URL}/events`;

export const eventsAPI = {
  getAllAdmin: () => axios.get(`${API_BASE}/admin`),
  create: (data) => axios.post(`${API_BASE}/admin`, data),
  update: (id, data) => axios.put(`${API_BASE}/admin/${id}`, data),
  delete: (id) => axios.delete(`${API_BASE}/admin/${id}`),
};
