import { useState } from 'react'
import './App.css'
import ProjectsGrid from './components/ProjectsGrid'
import UserProfile from './components/UserProfile'
import KanbanBoard from './components/KanbanBoard'
import ProfilerWrapper from './components/ProfilerWrapper'

function App() {
  const [count, setCount] = useState(0)

  const sampleProjects = [
    { id: 1, name: 'Aurora', price: 29, description: 'A colorful UI experiment', color: 'bg-gradient-to-br from-pink-500 to-yellow-400' },
    { id: 2, name: 'Nebula', price: 45, description: 'Data visualisation toolkit', color: 'bg-gradient-to-br from-indigo-500 to-purple-600' },
    { id: 3, name: 'Comet', price: 12, description: 'Small utility library', color: 'bg-gradient-to-br from-emerald-400 to-teal-500' },
    { id: 4, name: 'Zenith', price: 99, description: 'Premium component set', color: 'bg-gradient-to-br from-rose-500 to-orange-500' },
    { id: 5, name: 'Orbit', price: 5, description: 'Tiny animations pack', color: 'bg-gradient-to-br from-sky-400 to-blue-600' },
    { id: 6, name: 'Pulse', price: 19, description: 'Realtime hooks & utilities', color: 'bg-gradient-to-br from-violet-500 to-fuchsia-500' },
    { id: 7, name: 'Horizon', price: 39, description: 'Layouts & grids', color: 'bg-gradient-to-br from-lime-400 to-emerald-500' },
    { id: 8, name: 'Vertex', price: 24, description: '3D helpers', color: 'bg-gradient-to-br from-cyan-400 to-sky-600' },
    { id: 9, name: 'Echo', price: 8, description: 'Accessibility tools', color: 'bg-gradient-to-br from-stone-400 to-gray-600' },
  ]

  return (
    <>
      <header className="bg-white/80 sticky top-0 backdrop-blur z-10">
        <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">Optimisation demo</h1>
          <div className="flex items-center gap-3">
            <button
              className="px-3 py-1 rounded-md bg-gray-800 text-white"
              onClick={() => setCount((c) => c + 1)}
            >
              Count is {count}
            </button>
          </div>
        </div>
      </header>

      <main className="py-8">
        <UserProfile firstName="Alina" lastName="Said" />
        <ProjectsGrid projects={sampleProjects} />

        <ProfilerWrapper>
          <KanbanBoard />
        </ProfilerWrapper>
      </main>
    </>
  )
}

export default App
