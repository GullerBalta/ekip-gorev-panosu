import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import App from './App'
import { getToday } from './dates'
import { loadBoard, saveStatus } from './services/boardService'
import type { BoardData } from './types'

// Gerçek servis yerine küçük ve değişmeyen bir veri kullanılır, testler 1 saniye beklemez.
vi.mock('./services/boardService')

const board: BoardData = {
  users: [{ id: 1, name: 'Ayşe', role: 'Yönetici' }],
  tasks: [
    {
      id: 1,
      title: 'Rapor yaz',
      assigneeId: 1,
      dueDate: null,
      priority: 'high',
      status: 'in_progress',
      subtasks: [{ id: 10, title: 'Taslak', isDone: false }],
    },
  ],
}

beforeEach(() => {
  vi.mocked(loadBoard).mockResolvedValue(board)
})

afterEach(cleanup)

function getColumn(name: RegExp) {
  return within(screen.getByRole('region', { name }))
}

it('alt görev bitmeden görev Done sütununa taşınmaz, bitince taşınır', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.click(await screen.findByRole('button', { name: /Done'a taşı/ }))
  expect(getColumn(/In Progress/).getByText('Rapor yaz')).toBeTruthy()
  expect(screen.getByText(/taşınamadı: 1 alt görev tamamlanmadı/)).toBeTruthy()

  await user.click(screen.getByLabelText('Taslak'))
  await user.click(screen.getByRole('button', { name: /Done'a taşı/ }))
  expect(getColumn(/Done/).getByText('Rapor yaz')).toBeTruthy()
})

it('kayıt başarısız olursa kart eski sütununa döner ve tekrar denenebilir', async () => {
  let failSave = () => {}
  vi.mocked(saveStatus).mockReturnValueOnce(
    new Promise((_resolve, reject) => {
      failSave = () => reject(new Error('Bağlantı yok'))
    }),
  )
  const user = userEvent.setup()
  render(<App />)

  await user.click(await screen.findByLabelText('Taslak'))
  await user.click(screen.getByRole('button', { name: /Done'a taşı/ }))
  // Sunucudan cevap gelmeden kart Done sütununda görünür.
  expect(getColumn(/Done/).getByText('Rapor yaz')).toBeTruthy()

  failSave()
  const retryButton = await screen.findByRole('button', { name: /Tekrar dene/ })
  expect(getColumn(/In Progress/).getByText('Rapor yaz')).toBeTruthy()
  expect(screen.getByText(/kaydedilemedi, In Progress sütununa geri alındı/)).toBeTruthy()

  await user.click(retryButton)
  expect(getColumn(/Done/).getByText('Rapor yaz')).toBeTruthy()
})

it('boş form eksiği söyler, doldurulunca görev To Do sütununa eklenir', async () => {
  const user = userEvent.setup()
  render(<App />)
  await screen.findByText('Rapor yaz')

  await user.tab()
  await user.keyboard('{Enter}') // + Yeni görev
  await user.keyboard('{Enter}') // boş formu gönderir
  expect(screen.getByText('Başlık yaz.')).toBeTruthy()

  await user.keyboard('Sunumu hazırla')
  await user.tab()
  await user.selectOptions(document.activeElement!, 'Ayşe')
  await user.tab()
  await user.tab()
  await user.type(document.activeElement!, getToday())
  await user.tab()
  await user.keyboard('{Enter}') // Görevi ekle

  expect(getColumn(/To Do/).getByText('Sunumu hazırla')).toBeTruthy()
})

it('yükleme hatasında "Tekrar dene" görevleri yeniden yükler', async () => {
  vi.mocked(loadBoard).mockRejectedValueOnce(new Error('Bağlantı yok'))
  const user = userEvent.setup()
  render(<App />)

  await user.click(await screen.findByRole('button', { name: 'Tekrar dene' }))

  expect(await screen.findByText('Rapor yaz')).toBeTruthy()
})