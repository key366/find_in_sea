import { http } from './http'

export const offlineBundle = async () => {
  const { data } = await http.get('/offline/bundle')
  return data as { assets: string[] }
}
