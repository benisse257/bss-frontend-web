import axios from 'axios'
import { API_BASE_URL } from './apiConfig'

export const apiClient = axios.create({ baseURL: API_BASE_URL, timeout: 15000 })

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('bss_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
