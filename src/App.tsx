import { Board } from './components/Board'
import { useBoard } from './hooks/useBoard'

function App() {
  const { loadStatus, users, tasks, retry, toggleSubtask, changeStatus, addTask } = useBoard()

  return (
    <main>
      <h1>Ekip Görev Panosu</h1>

      {loadStatus === 'loading' && (
        <p className="message" role="status">
          Görevler yükleniyor…
        </p>
      )}

      {loadStatus === 'error' && (
        <div className="message" role="alert">
          <p>Görevler yüklenemedi. Bağlantını kontrol edip tekrar deneyebilirsin.</p>
          <button type="button" onClick={retry}>
            Tekrar dene
          </button>
        </div>
      )}

      {loadStatus === 'ready' && (
        <Board
          tasks={tasks}
          users={users}
          onToggleSubtask={toggleSubtask}
          onChangeStatus={changeStatus}
          onAddTask={addTask}
        />
      )}
    </main>
  )
}

export default App