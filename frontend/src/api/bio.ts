import { http } from './http'

export interface BioModel {
  id: string
  cnName: string
  enName: string
  taxonomy: string
  desc: string
  imgUrl: string
  audioUrl?: string | null
  alias: string[]
}

export const listBios = async (page=0, size=20) => {
  const { data } = await http.get(`/bio`, { params: { page, size } })
  return data as { items: BioModel[], page: number, size: number, total: number }
}
export const getBio = async (id: string) => {
  const { data } = await http.get(`/bio/${id}`)
  return data as BioModel
}
export const searchBios = async (q: string) => {
  const { data } = await http.get(`/bio/search`, { params: { q } })
  return data as { items: BioModel[] }
}
export const markFavorite = async (id: string, fav: boolean) => {
  const { data } = await http.post(`/bio/${id}/favorite`, { fav }, {
    headers: { 'X-User': localStorage.getItem('xuser') || 'user1' }
  })
  return data as { status: string }
}
