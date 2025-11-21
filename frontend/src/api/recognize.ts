import { http } from './http'

export const recognize = async (file: File) => {
  const form = new FormData()
  form.append('image', file)
  const { data } = await http.post('/recognize', form)
  return data as { candidates: { bioId: string, confidence: number }[], top: { bioId: string, confidence: number } }
}

export const feedback = async (bioId: string, confidence: number, isCorrect: boolean) => {
  const { data } = await http.post('/recognize/feedback', { bioId, confidence, isCorrect })
  return data as { status: string }
}
