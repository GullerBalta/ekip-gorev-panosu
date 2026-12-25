import type { BoardData, Status } from '../types'

const DELAY_MS = 1000

// Gerçek bir API gibi cevap gecikir.
function wait() {
  return new Promise((resolve) => setTimeout(resolve, DELAY_MS))
}

// Adres satırına ?hata=1 yazılırsa yükleme, ?hata=kayit yazılırsa kaydetme başarısız olur.
function getSimulatedError() {
  return new URLSearchParams(window.location.search).get('hata')
}

export async function loadBoard(): Promise<BoardData> {
  await wait()

  if (getSimulatedError() === '1') {
    throw new Error('Görevler yüklenemedi.')
  }

  const file = await import('../data/gorevler.json')
  return file.default as BoardData
}

// Gerçek sunucu olmadığı için bir şey saklamaz, yalnızca bekler ve başarılı veya başarısız olur.
export async function saveStatus(taskId: number, status: Status): Promise<void> {
  await wait()

  if (getSimulatedError() === 'kayit') {
    throw new Error(`Görev ${taskId} "${status}" olarak kaydedilemedi.`)
  }
}