import React from 'react'

const ProjectCard = React.memo(function ProjectCard({ project, onAdd }) {
  const handleClick = () => onAdd(project.id)

  return (
    <div
      className={`p-4 rounded-lg shadow-lg text-white flex flex-col justify-between h-full card-hover fade-in-up transform hover:scale-105 hover:shadow-2xl ${project.color}`}
      style={{ animationDelay: `${project.id * 80}ms` }}
    >
      <div>
        <h3 className="font-semibold text-lg">{project.name}</h3>
        <p className="mt-2 text-sm opacity-90">{project.description}</p>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="font-bold text-xl">${project.price}</span>
        <button
          onClick={handleClick}
          className="ml-3 bg-white bg-opacity-90 text-black px-3 py-1 rounded-md hover:bg-opacity-100 transition"
        >
          Add
        </button>
      </div>
    </div>
  )
})

export default ProjectCard
