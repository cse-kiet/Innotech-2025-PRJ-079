

import axios from 'axios';

const BACKEND_BASE_URL = 'http://localhost:3000/api'; 
const api = axios.create({ baseURL: BACKEND_BASE_URL });

api.interceptors.request.use((config) => {
    // JWT logic to be added here later
    return config;
});

export default api;