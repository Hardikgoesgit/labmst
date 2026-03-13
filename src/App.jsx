import './App.css'
import Users from './components/Users'

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <h1>Users List</h1>
        <p>Fetched from JSONPlaceholder API</p>
      </header>
      <Users />
    </main>
  )
}

export default App
