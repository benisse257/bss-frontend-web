import { apiClient } from '@/services/api/apiClient'
import { USE_MOCKS } from '@/services/api/apiConfig'
export const authApi = { login: async (payload:{email:string;password:string}) => USE_MOCKS ? { token:'mock-token' } : (await apiClient.post('/auth/login', payload)).data }
