import axios from 'axios';
import { store } from '../store';

// Create axios instance with auth token
export const axiosInstance = axios.create({
  baseURL: 'https://azure-data-ai-demomap.azurewebsites.net/api',
});

// Add request interceptor to include auth token
axiosInstance.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const accessToken = state?.user?.accessToken;
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Get breadcrumb text
export const getBreadcrumb = (key, name) => {
  if (!key || !name) return '';
  return `${key} - ${name}`;
};

// Get file icon based on file type
export const getFileIcon = (type) => {
  const iconMap = {
    1: 'https://sttechexperiencesassets.blob.core.windows.net/techexperience/PDF.png',
    2: 'https://sttechexperiencesassets.blob.core.windows.net/techexperience/PowerPoint.png',
    3: 'https://sttechexperiencesassets.blob.core.windows.net/techexperience/Word.png',
    4: 'https://sttechexperiencesassets.blob.core.windows.net/techexperience/Video.png',
    5: 'https://sttechexperiencesassets.blob.core.windows.net/techexperience/Excel.png',
    6:  'https://sttechexperiencesassets.blob.core.windows.net/techexperience/Excel.png',
  };
  return iconMap[type] || iconMap[6]; // Default to link icon
};

