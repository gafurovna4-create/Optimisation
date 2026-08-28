import React, { useMemo, useCallback, useState } from 'react'
import ProjectCard from './ProjectCard'

export default function ProjectsGrid({ projects }) {
  const [cart, setCart] = useState([])
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  // ensure we have a 1000-item dataset for the medium exercise
  const baseProjects = useMemo(() => {
    if (Array.isArray(projects) && projects.length >= 1000) return projects

    const arr = []
    for (let i = 1; i <= 1000; i++) {
      arr.push({ id: `p${i}`, name: `Product ${i}`, price: Math.floor(Math.random() * 200) + 1 })
    }
    // merge any provided projects at the start for demonstration
    if (Array.isArray(projects) && projects.length > 0) {
      return [...projects, ...arr].slice(0, 1000)
    }
    return arr
  }, [projects])

  const memoProjects = useMemo(() => baseProjects, [baseProjects])

  const handleAdd = useCallback((id) => {
    setCart((c) => [...c, id])
  }, [])

  const min = useMemo(() => (minPrice === '' ? Number.NEGATIVE_INFINITY : Number(minPrice)), [minPrice])
  const max = useMemo(() => (maxPrice === '' ? Number.POSITIVE_INFINITY : Number(maxPrice)), [maxPrice])

  const filtered = useMemo(() => {
    return memoProjects.filter((p) => p.price >= min && p.price <= max)
  }, [memoProjects, min, max])

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold fade-in-up">Projects</h2>
        <div className="text-sm text-gray-700">In cart: {cart.length}</div>
      </div>

      <div className="mb-4 flex flex-wrap gap-3 items-center">
        <label className="text-sm">Min price:</label>
        <input type="number" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="border rounded px-2 py-1" />
        <label className="text-sm">Max price:</label>
        <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="border rounded px-2 py-1" />
        <button onClick={() => { setMinPrice(''); setMaxPrice('') }} className="ml-2 px-3 py-1 bg-gray-200 rounded">Reset</button>
        <div className="ml-auto text-sm text-gray-600">Showing {filtered.length} / {memoProjects.length}</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filtered.map((p) => (
          <div key={p.id} className="h-full">
            <ProjectCard project={p} onAdd={handleAdd} />
          </div>
        ))}
      </div>
    </div>
  )
}
