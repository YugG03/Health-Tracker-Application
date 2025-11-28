/// <reference types="vite/client" />
import axios from 'axios'

const API = axios.create({
  baseURL: (import.meta.env.VITE_API_URL as string) || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' }
})

API.interceptors.request.use((cfg) => {
  const token = localStorage.getItem('token')
  if (token) {
    cfg.headers = cfg.headers || {}
    ;(cfg.headers as any).Authorization = `Bearer ${token}`
  }
  return cfg
})

export default API
