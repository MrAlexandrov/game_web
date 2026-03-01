import client from './client'
import type { ApiPack } from '@/types/api'

export async function getPacks(): Promise<ApiPack[]> {
  const res = await client.get<ApiPack[]>('/packs')
  return res.data
}

export async function createPack(name: string, description?: string): Promise<ApiPack> {
  const res = await client.post<ApiPack>('/packs', { name, description })
  return res.data
}

export async function getPack(packId: string): Promise<ApiPack> {
  const res = await client.get<ApiPack>(`/packs/${packId}`)
  return res.data
}
