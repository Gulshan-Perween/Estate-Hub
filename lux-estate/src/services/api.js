import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://realstate-x2md.vercel.app';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    if (response.data && response.data.success === false) {
      throw new Error(response.data.message || 'Request failed');
    }
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (credentials) => api.post('/api/auth/login', credentials),
  register: (userData) => api.post('/api/auth/register', userData),
  logout: () => api.post('/api/auth/logout'),
};

// Properties APIs
export const propertiesAPI = {
  // Get all public properties (verified only)
  getAllPublic: async (params = {}) => {
    try {
      const response = await api.get('/api/properties', { params });
      if (response.data.success && Array.isArray(response.data.properties)) {
        return { ...response, data: response.data.properties };
      }
      return { ...response, data: [] };
    } catch (error) {
      console.error('Error fetching properties:', error);
      throw error;
    }
  },
  
  // Get all properties with filters (admin/owner)
  getAll: async (params = {}) => {
    try {
      const cleanParams = {};
      Object.keys(params).forEach(key => {
        if (params[key] && params[key] !== '' && params[key] !== 'undefined') {
          cleanParams[key] = params[key];
        }
      });
      
      const response = await api.get('/api/properties', { params: cleanParams });
      if (response.data.success && Array.isArray(response.data.properties)) {
        return { ...response, data: response.data.properties };
      }
      return { ...response, data: [] };
    } catch (error) {
      console.error('Error fetching properties:', error);
      throw error;
    }
  },
  
  // Get single property by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/api/properties/${id}`);
      let property = null;
      if (response.data.success && response.data.property) {
        property = response.data.property;
      } else if (response.data.property) {
        property = response.data.property;
      }
      return { ...response, data: property };
    } catch (error) {
      console.error('Error fetching property details:', error);
      throw error;
    }
  },
  
  // Get owner's listings
  getMyListings: async () => {
    try {
      const response = await api.get('/api/properties/my');
      if (response.data.success && Array.isArray(response.data.properties)) {
        return { ...response, data: response.data.properties };
      }
      return { ...response, data: [] };
    } catch (error) {
      console.error('Error fetching my listings:', error);
      throw error;
    }
  },
  
  // Create new property (owner only)
  createProperty: async (formData) => {
    try {
      const response = await api.post('/api/properties', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response;
    } catch (error) {
      console.error('Error creating property:', error);
      throw error;
    }
  },
};

// Admin APIs
export const adminAPI = {
  getStats: () => api.get('/api/admin/stats'),
  getPendingProperties: () => api.get('/api/admin/properties/pending'),
  verifyProperty: (id, data) => api.put(`/api/admin/properties/${id}/verify`, data),
  toggleFeatured: (id) => api.put(`/api/admin/properties/${id}/feature`),
  getAllUsers: () => api.get('/api/admin/users'),
};

// Owner APIs
export const ownerAPI = {
  getDashboardStats: () => api.get('/api/owner/dashboard/stats'),
  getMyListings: () => api.get('/api/properties/my'),
  deleteProperty: (id) => api.delete(`/api/properties/${id}`),
  updateProperty: (id, data) => api.put(`/api/properties/${id}`, data),
};

export default api;