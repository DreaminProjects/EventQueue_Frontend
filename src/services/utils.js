export { API_BASE_URL, API_ORIGIN, SOCKET_URL, GOOGLE_AUTH_URL, resolveAssetUrl } from '../config.js';

export const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw data;
  }
  return data;
};
