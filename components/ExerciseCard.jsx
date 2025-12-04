import React, { useEffect, useState } from 'react'
import HumanMuscleSVG from './HumanMuscleSVG'

export default function ExerciseCard({ title, description, muscles = [], mobility = false }) {
  // muscles can be array of strings or objects {name: 'Quads'}
  const muscleNames = muscles.map(m => typeof m === 'string' ? m : (m.name || ''))

  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    if (!muscleNames || muscleNames.length === 0) return
    const id = setInterval(() => {
      setActiveIdx(p => (p + 1) % muscleNames.length)
    }, 1400)
    return () => clearInterval(id)
  }, [muscleNames])

  return (
    <div className="bg-white rounded-2xl shadow p-4 flex gap-4 items-center">
      <div className="relative w-44 h-44 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
        <HumanMuscleSVG muscles={muscleNames} activeIndex={activeIdx} size={160} />
        {mobility && (
          <div className="absolute top-3 left-3 bg-emerald-600 text-white text-xs px-2 py-1 rounded-full shadow">
            Mobility
          </div>
        )}
      </div>

      <div className="flex-1">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="text-sm text-gray-500 mt-1">{description}</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2 items-center">
          {muscleNames.map((m, i) => (
            <div key={i} className={`px-2 py-1 rounded-md text-xs border ${i===activeIdx ? 'bg-pink-50 border-pink-300 text-pink-700 font-medium' : 'bg-gray-50 border-gray-200 text-gray-700'}`}>
              {m}
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-xs text-gray-500">
            {mobility ? "Includes mobility work" : "Strength-focused"}
          </div>
          <div className="text-sm">
            <button className="px-3 py-1 rounded-md bg-indigo-600 text-white text-sm">Start</button>
          </div>
        </div>
      </div>
    </div>
  )
}
