import { useBoard } from './hooks/useBoard'

function App() {
  const { loadStatus, users, tasks, retry } = useBoard()

  return (
    <main>
      <h1>Ekip Görev Panosu</h1>

      {loadStatus === 'loading' && <p role="status">Görevler yükleniyor…</p>}

      {loadStatus === 'error' && (
        <div role="alert">
          <p>Görevler yüklenemedi. Bağlantını kontrol edip tekrar deneyebilirsin.</p>
          <button type="button" onClick={retry}>
            Tekrar dene
          </button>
        </div>
      )}

      {loadStatus === 'ready' && (
        <p>
          {tasks.length} görev ve {users.length} kullanıcı yüklendi.
        </p>
      )}
    </main>
  )
}

export default App