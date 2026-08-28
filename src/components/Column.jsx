import React, { useMemo } from 'react'
import KanbanCard from './KanbanCard'

export default function Column({ column, onDropCard }) {
  const count = useMemo(() => column.cards.length, [column.cards])

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e) => {
    e.preventDefault()
    try {
      const payload = JSON.parse(e.dataTransfer.getData('text/plain'))
      onDropCard(payload.cardId, payload.from, column.id)
    } catch (err) {
      // ignore
    }
  }

  return (
    <div className="flex-1 bg-gray-50 p-4 rounded-md min-h-[200px]">
      <div className="flex items-center justify-between mb-3">
        <div className="font-semibold">{column.title}</div>
        <div className="text-sm text-gray-500">{count}</div>
      </div>

      <div onDragOver={handleDragOver} onDrop={handleDrop}>
        {column.cards.map((c) => (
          <KanbanCard key={c.id} card={c} columnId={column.id} />
        ))}
      </div>
    </div>
  )
}
