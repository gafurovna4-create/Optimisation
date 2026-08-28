import React from 'react'

const KanbanCard = React.memo(function KanbanCard({ card, columnId }) {
  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', JSON.stringify({ cardId: card.id, from: columnId }))
    e.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className="p-3 mb-3 bg-white rounded shadow-sm cursor-grab"
    >
      <div className="font-medium">{card.title}</div>
      {card.description && <div className="text-sm text-gray-500">{card.description}</div>}
    </div>
  )
})

export default KanbanCard
