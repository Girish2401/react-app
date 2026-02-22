// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'

export const API_ENDPOINTS = {
  USERS: `${API_BASE_URL}/users`,
}

export default API_BASE_URL

