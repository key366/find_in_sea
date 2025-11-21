import { http } from './http'

export const login = async (account: string, password: string) => {
  const { data } = await http.post('/auth/login', { account, password })
  localStorage.setItem('token', data.token)
  return data as { token: string, expire: number }
}
export const refresh = async (token: string) => {
  const { data } = await http.post('/auth/refresh', { token })
  localStorage.setItem('token', data.token)
  return data as { token: string, expire: number }
}
