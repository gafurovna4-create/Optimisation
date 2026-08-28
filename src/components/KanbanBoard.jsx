import React, { useState, useCallback, useMemo } from 'react'
import Column from './Column'

export default function KanbanBoard() {
  const [columns, setColumns] = useState(() => [
    { id: 'todo', title: 'To Do', cards: [ { id: 'c1', title: 'Setup project', description: 'Initialize repo and deps' }, { id: 'c2', title: 'Design UI', description: 'Create mockups' } ] },
    { id: 'inprogress', title: 'In Progress', cards: [ { id: 'c3', title: 'Implement grid', description: 'Projects grid with memo' } ] },
    { id: 'done', title: 'Done', cards: [ { id: 'c4', title: 'Kickoff', description: 'Initial meeting' } ] },
  ])

  const onDropCard = useCallback((cardId, fromId, toId) => {
    if (fromId === toId) return

    setColumns((cols) => {
      const fromIdx = cols.findIndex((c) => c.id === fromId)
      const toIdx = cols.findIndex((c) => c.id === toId)
      if (fromIdx === -1 || toIdx === -1) return cols

      const cardIndex = cols[fromIdx].cards.findIndex((c) => c.id === cardId)
      if (cardIndex === -1) return cols

      const card = cols[fromIdx].cards[cardIndex]

      // remove from source
      const newFromCards = cols[fromIdx].cards.filter((c) => c.id !== cardId)
      const newToCards = [card, ...cols[toIdx].cards]

      const newCols = cols.map((col, idx) => {
        if (idx === fromIdx) return { ...col, cards: newFromCards }
        if (idx === toIdx) return { ...col, cards: newToCards }
        return col
      })

      return newCols
    })
  }, [])

  const stats = useMemo(() => {
    const total = columns.reduce((s, c) => s + c.cards.length, 0)
    return { total }
  }, [columns])

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold">Kanban</h2>
        <div className="text-sm text-gray-700">Total cards: {stats.total}</div>
      </div>

      <div className="flex gap-4">
        {columns.map((col) => (
          <Column key={col.id} column={col} onDropCard={onDropCard} />
        ))}
      </div>
    </div>
  )
}
