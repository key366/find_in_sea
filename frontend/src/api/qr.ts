import { http } from './http'

export const resolveQR = async (code: string) => {
  const { data } = await http.get(`/qr/${code}`)
  return data as { bioId: string, mapping: string }
}
