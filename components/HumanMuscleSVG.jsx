import React from 'react'

/**
 * HumanMuscleSVG
 * props:
 *  - muscles: array of muscle names (strings)
 *  - activeIndex: index of currently active muscle to highlight (number)
 *  - size: px
 */
export default function HumanMuscleSVG({ muscles = [], activeIndex = 0, size = 160 }) {
  const frontSet = new Set(['Quads','Calves','Chest','Delts','Abs','Obliques','Biceps','Forearms','Hip flexors'])
  const backSet = new Set(['Glutes','Hamstrings','Lats','Traps','Spinal erectors','Posterior delts'])

  const hasFront = muscles.some(m => frontSet.has(m))
  const hasBack = muscles.some(m => backSet.has(m))
  const defaultView = hasBack && !hasFront ? 'back' : 'front'
  // decide view based on active muscle too
  const activeMuscle = muscles && muscles.length ? muscles[activeIndex % muscles.length] : null
  const view = activeMuscle && backSet.has(activeMuscle) && !frontSet.has(activeMuscle) ? 'back' : (activeMuscle && frontSet.has(activeMuscle) && !backSet.has(activeMuscle) ? 'front' : defaultView)

  const isActive = (name) => activeMuscle && name && name.toLowerCase() === activeMuscle.toLowerCase()

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 200 480" width={size} height={Math.round(size*2.6)} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glo" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <style>{`.m { fill:#f8fafc; stroke:#e2e8f0; } .a { fill:#fb7185; filter:url(#glo);} .dim{opacity:0.45}`}</style>
        </defs>

        {/* torso outline */}
        <g transform="translate(0,8)">
          <rect x="48" y="4" rx="22" ry="22" width="104" height="440" fill="none" stroke="#f1f5f9" />
        </g>

        {view === 'front' && (
          <g>
            <path className={isActive('Chest')?'a m':'m'} d="M80 60 C96 46 104 46 120 60 C138 80 138 104 120 118 C104 128 96 128 80 118 C60 104 60 80 80 60 Z" />
            <rect className={isActive('Abs')?'a m':'m'} x="82" y="120" width="36" height="70" rx="6" />
            <path className={isActive('Obliques')?'a m':'m'} d="M70 130 C62 150 62 170 70 190 L78 180 C74 165 74 150 78 140 Z" />
            <path className={isActive('Obliques')?'a m':'m'} d="M130 130 C138 150 138 170 130 190 L122 180 C126 165 126 150 122 140 Z" />
            <path className={isActive('Quads')?'a m':'m'} d="M78 200 C66 260 66 320 76 360 L92 360 C86 320 86 260 98 200 Z" />
            <path className={isActive('Quads')?'a m':'m'} d="M122 200 C134 260 134 320 124 360 L108 360 C114 320 114 260 102 200 Z" />
            <path className={isActive('Calves')?'a m':'m'} d="M86 360 C84 380 84 400 88 420 L98 420 C96 400 96 380 94 360 Z" />
            <path className={isActive('Calves')?'a m':'m'} d="M114 360 C116 380 116 400 112 420 L102 420 C104 400 104 380 106 360 Z" />
            <path className={isActive('Delts')?'a m':'m'} d="M60 60 C40 78 40 98 60 110 C66 95 72 78 60 60 Z" />
            <path className={isActive('Delts')?'a m':'m'} d="M140 60 C160 78 160 98 140 110 C134 95 128 78 140 60 Z" />
            <path className={isActive('Biceps')?'a m':'m'} d="M48 110 C44 130 44 150 52 160 C58 145 60 125 48 110 Z" />
            <path className={isActive('Biceps')?'a m':'m'} d="M152 110 C156 130 156 150 148 160 C142 145 140 125 152 110 Z" />
            <path className={isActive('Hip flexors')?'a m':'m'} d="M88 190 C98 180 102 180 112 190 C110 200 90 200 88 190 Z" />
          </g>
        )}

        {view === 'back' && (
          <g>
            <path className={isActive('Traps')?'a m':'m'} d="M80 40 C96 32 104 32 120 40 C150 68 150 86 120 102 C110 96 90 96 80 102 C50 86 50 68 80 40 Z" />
            <path className={isActive('Lats')?'a m':'m'} d="M58 110 C46 150 46 200 62 240 C76 210 86 150 58 110 Z" />
            <path className={isActive('Lats')?'a m':'m'} d="M142 110 C154 150 154 200 138 240 C124 210 114 150 142 110 Z" />
            <path className={isActive('Spinal erectors')?'a m':'m'} d="M96 120 C94 160 94 220 96 300 L104 300 C106 220 106 160 104 120 Z" />
            <path className={isActive('Glutes')?'a m':'m'} d="M88 260 C98 250 122 250 132 260 C118 284 102 284 88 260 Z" />
            <path className={isActive('Hamstrings')?'a m':'m'} d="M78 300 C70 340 70 380 74 420 L92 420 C88 380 88 340 96 300 Z" />
            <path className={isActive('Hamstrings')?'a m':'m'} d="M122 300 C130 340 130 380 126 420 L108 420 C112 380 112 340 104 300 Z" />
          </g>
        )}
      </svg>

      <div className="mt-2 flex flex-wrap gap-2 justify-center text-xs">
        {muscles.map((m, i) => (
          <div key={i} className={`px-2 py-1 rounded-md ${i===activeIndex ? 'bg-pink-50 text-pink-700 border border-pink-200' : 'bg-white border text-gray-700'}`}>
            {m}
          </div>
        ))}
      </div>
    </div>
  )
}
