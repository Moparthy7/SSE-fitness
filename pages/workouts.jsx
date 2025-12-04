import React from 'react'
import ExerciseCard from '../components/ExerciseCard'
import Link from 'next/link'

const sample = {
  beginner: [
    { title: 'Bodyweight Squat', description: 'Build lower-body strength and hip mobility.', muscles: ['Quads','Glutes','Hamstrings'], mobility: true },
    { title: 'Incline Push-up', description: 'Upper-body push strength, shoulder-friendly.', muscles: ['Chest','Delts','Triceps'], mobility: true },
  ],
  intermediate: [
    { title: 'Goblet Squat', description: 'Load progression for quad/glute strength.', muscles: ['Quads','Glutes'], mobility: true },
    { title: 'Romanian Deadlift', description: 'Posterior chain strength and hip hinge mobility.', muscles: ['Hamstrings','Glutes'], mobility: true },
  ],
  advanced: [
    { title: 'Barbell Back Squat', description: 'Higher load, core and lower-body demand.', muscles: ['Quads','Glutes','Spinal erectors'], mobility: true },
    { title: 'Weighted Pull-up', description: 'Upper-body pulling strength with scapular control.', muscles: ['Lats','Biceps','Traps'], mobility: true },
  ],
}

export default function Workouts() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Workouts — Beginner • Intermediate • Advanced</h1>
          <Link href="/dashboard" className="text-sm text-indigo-600">← Back to dashboard</Link>
        </div>

        <Section title="Beginner" subtitle="Start here: mobility + movement patterns">
          {sample.beginner.map((ex,i)=>(<div key={i} className="mb-4"><ExerciseCard {...ex} /></div>))}
        </Section>

        <Section title="Intermediate" subtitle="Progress the load and complexity">
          {sample.intermediate.map((ex,i)=>(<div key={i} className="mb-4"><ExerciseCard {...ex} /></div>))}
        </Section>

        <Section title="Advanced" subtitle="High intensity & technical lifts">
          {sample.advanced.map((ex,i)=>(<div key={i} className="mb-4"><ExerciseCard {...ex} /></div>))}
        </Section>
      </div>
    </div>
  )
}

function Section({ title, subtitle, children }) {
  return (
    <section className="mb-8">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">{title}</h2>
          <div className="text-sm text-gray-500">{subtitle}</div>
        </div>
      </div>
      <div className="flex flex-col gap-4">{children}</div>
    </section>
  )
}
