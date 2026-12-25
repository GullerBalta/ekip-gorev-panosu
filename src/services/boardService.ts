import type { BoardData } from '../types'

const DELAY_MS = 1000

// Gerçek bir API gibi davranır: cevap gecikir ve istenirse hata verir.
// Hata durumunu görmek için adres satırına ?hata=1 yazılır.
export async function loadBoard(): Promise<BoardData> {
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS))

  if (new URLSearchParams(window.location.search).get('hata') === '1') {
    throw new Error('Görevler yüklenemedi.')
  }

  const file = await import('../data/gorevler.json')
  return file.default as BoardData
}