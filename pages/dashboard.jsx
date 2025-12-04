// pages/dashboard.jsx
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import supabase from '../lib/supabaseClient'

const workoutPlans = {
  beginner: {
    title: 'Beginner – 4 Day Split',
    description: 'Perfect if you are just starting out. Focus on form & base strength.',
    week: [
      { day: 'Monday', rest: false, focus: 'Back & Biceps',
        workouts: [
          { name: 'Lat pulldown – 3 × 10' },
          { name: 'Seated cable row – 3 × 10' },
          { name: 'One-arm row – 3 × 10 each' },
          { name: 'Dumbbell curl – 3 × 12' },
          { name: 'Hammer curl – 3 × 12' }
        ]
      },
      { day: 'Tuesday', rest: false, focus: 'Chest & Triceps',
        workouts: [
          { name: 'Flat dumbbell press – 3 × 10' },
          { name: 'Incline press – 3 × 10' },
          { name: 'Machine chest press – 3 × 12' },
          { name: 'Tricep pushdown – 3 × 12' },
          { name: 'Overhead extension – 3 × 12' }
        ]
      },
      { day: 'Wednesday', rest: true, note: 'Full rest day.' },
      { day: 'Thursday', rest: false, focus: 'Legs',
        workouts: [
          { name: 'Goblet squat – 3 × 10' },
          { name: 'Leg press – 3 × 12' },
          { name: 'RDL – 3 × 10' },
          { name: 'Leg curl – 3 × 12' },
          { name: 'Calf raise – 4 × 15' }
        ]
      },
      { day: 'Friday', rest: true, note: 'Rest day.' },
      { day: 'Saturday', rest: false, focus: 'Shoulders & Arms',
        workouts: [
          { name: 'DB shoulder press – 3 × 10' },
          { name: 'Lateral raise – 3 × 12–15' },
          { name: 'Rear delt fly – 3 × 12–15' },
          { name: 'Bicep curl – 3 × 12' },
          { name: 'Tricep pushdown – 3 × 12' }
        ]
      },
      { day: 'Sunday', rest: true, note: 'Rest day.' }
    ]
  },

  intermediate: {
    title: 'Intermediate – Push Pull Legs',
    description: 'Train smarter. Higher volume & strength focus.',
    week: [
      { day: 'Monday', rest: false, focus: 'Push',
        workouts: [
          { name: 'Bench press – 4 × 6–8' },
          { name: 'Incline press – 3 × 8–10' },
          { name: 'Shoulder press – 3 × 8–10' },
          { name: 'Lateral raise – 3 × 12–15' },
          { name: 'Dips – 3 × 10–12' }
        ]
      },
      { day: 'Tuesday', rest: false, focus: 'Pull',
        workouts: [
          { name: 'Pull-ups – 4 × 6–10' },
          { name: 'Machine row – 3 × 8–10' },
          { name: 'Face pulls – 3 × 12–15' },
          { name: 'Barbell curl – 3 × 8–12' }
        ]
      },
      { day: 'Wednesday', rest: false, focus: 'Legs',
        workouts: [
          { name: 'Squat – 4 × 6–10' },
          { name: 'RDL – 3 × 8–10' },
          { name: 'Lunges – 3 × 10 each' },
          { name: 'Leg curl – 3 × 10–12' },
          { name: 'Calf raise – 4 × 15' }
        ]
      },
      { day: 'Thursday', rest: true, note: 'Recovery focus.' },
      { day: 'Friday', rest: false, focus: 'Push',
        workouts: [
          { name: 'Incline press – 4 × 6–8' },
          { name: 'DB shoulder press – 3 × 8–10' },
          { name: 'Skull crushers – 3 × 10–12' }
        ]
      },
      { day: 'Saturday', rest: false, focus: 'Pull',
        workouts: [
          { name: 'Chin-ups – 4 × 6–10' },
          { name: 'Row – 3 × 8–10' },
          { name: 'Hammer curl – 3 × 10–12' }
        ]
      },
      { day: 'Sunday', rest: true, note: 'Mobility day.' }
    ]
  },

  advanced: {
    title: 'Advanced – Upper / Lower Split',
    description: 'Perfect for experienced lifters.',
    week: [
      { day: 'Monday', rest: false, focus: 'Upper A',
        workouts: [
          { name: 'Bench press – 4 × 6' },
          { name: 'Row – 3 × 8' }
        ]
      },
      { day: 'Tuesday', rest: false, focus: 'Lower A',
        workouts: [
          { name: 'Squat – 4 × 6' },
          { name: 'RDL – 3 × 8' }
        ]
      },
      { day: 'Wednesday', rest: true, note: 'Rest day.' },
      { day: 'Thursday', rest: false, focus: 'Upper B',
        workouts: [
          { name: 'Incline press – 4 × 6–8' },
          { name: 'Pulldown – 3 × 8' }
        ]
      },
      { day: 'Friday', rest: false, focus: 'Lower B',
        workouts: [
          { name: 'Hack squat – 4 × 6–8' },
          { name: 'Hip thrust – 3 × 10' }
        ]
      },
      { day: 'Saturday', rest: true, note: 'Rest day.' },
      { day: 'Sunday', rest: true, note: 'Rest day.' }
    ]
  }
}

export default function Dashboard() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState(null)
  const [error, setError] = useState('')
  const [darkMode, setDarkMode] = useState(false)

  const [activeView, setActiveView] = useState('workouts') // workouts | profile | settings
  const [level, setLevel] = useState(null) // beginner | intermediate | advanced | null
  const [day, setDay] = useState(null) // index of selected day

  // password management state
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordLoading, setPasswordLoading] = useState(false)
  const [passwordError, setPasswordError] = useState('')
  const [passwordMessage, setPasswordMessage] = useState('')

  // apply dark mode to <html> tag
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  }, [darkMode])

  // auth check
  useEffect(() => {
    async function fetchUser() {
      try {
        const { data, error } = await supabase.auth.getUser()
        if (error) throw error
        if (!data?.user) return router.replace('/')
        setProfile({ email: data.user.email })
        setLoading(false)
      } catch (err) {
        console.error(err)
        setError(err.message || 'Failed to load user.')
        setLoading(false)
        router.replace('/')
      }
    }
    fetchUser()
  }, [router])

  function logout() {
    supabase.auth.signOut()
    router.replace('/')
  }

  async function handlePasswordChange(e) {
    e.preventDefault()
    setPasswordError('')
    setPasswordMessage('')

    if (!newPassword || !confirmPassword) {
      setPasswordError('Enter new password and confirm it.')
      return
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match.')
      return
    }

    setPasswordLoading(true)
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword })
      if (error) throw error
      setPasswordMessage('Password updated successfully.')
      setNewPassword('')
      setConfirmPassword('')
    } catch (err) {
      setPasswordError(err.message || 'Failed to update password.')
    } finally {
      setPasswordLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 dark:text-white">
        Loading...
      </div>
    )
  }

  const plan = level ? workoutPlans[level] : null
  const selectedDay = plan && day !== null ? plan.week[day] : null

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 dark:text-white transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow px-4 py-3 flex justify-between items-center">
        <div className="font-semibold text-sm">
          S.S.E – Strength • Stamina • Endurance
        </div>
        <button
          onClick={logout}
          className="bg-red-600 text-white text-xs px-3 py-1 rounded-lg"
        >
          Logout
        </button>
      </header>

      <div className="flex max-w-6xl mx-auto pt-6 gap-6 px-4">
        {/* Sidebar */}
        <div className="w-48 space-y-2">
          {['workouts', 'profile', 'settings'].map((menu) => (
            <button
              key={menu}
              onClick={() => {
                setActiveView(menu)
                setDay(null)
              }}
              className={`w-full px-3 py-2 rounded-lg text-sm capitalize ${
                activeView === menu
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-gray-800 dark:text-gray-200'
              }`}
            >
              {menu}
            </button>
          ))}
        </div>

        {/* Main content */}
        <main className="flex-1 bg-white dark:bg-gray-800 rounded-xl p-6">
          {error && (
            <div className="mb-4 text-sm text-red-500">
              {error}
            </div>
          )}

          {/* WORKOUTS VIEW */}
          {activeView === 'workouts' && (
            <>
              {!level && (
                <div className="text-center">
                  <h2 className="text-lg font-semibold mb-6">
                    Choose your level
                  </h2>
                  <div className="flex gap-4 justify-center flex-wrap">
                    {['beginner', 'intermediate', 'advanced'].map((l) => (
                      <button
                        key={l}
                        onClick={() => {
                          setLevel(l)
                          setDay(null)
                        }}
                        className="px-4 py-3 bg-indigo-600 text-white rounded-lg capitalize"
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {level && !selectedDay && (
                <div>
                  <h3 className="text-lg font-bold mb-2">{plan.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    {plan.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {plan.week.map((d, i) => (
                      <button
                        key={i}
                        disabled={d.rest}
                        onClick={() => setDay(i)}
                        className={`px-4 py-2 rounded-lg text-sm ${
                          d.rest
                            ? 'bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-300 cursor-not-allowed'
                            : 'bg-gray-100 dark:bg-gray-700 dark:text-white'
                        }`}
                      >
                        {d.day}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setLevel(null)}
                    className="text-xs underline text-gray-500 dark:text-gray-300"
                  >
                    Change level
                  </button>
                </div>
              )}

              {level && selectedDay && (
                <div>
                  <button
                    onClick={() => setDay(null)}
                    className="text-xs underline mb-4 text-gray-500 dark:text-gray-300"
                  >
                    Back to days
                  </button>

                  <h4 className="font-semibold mb-2">
                    {selectedDay.day}{' '}
                    {selectedDay.focus ? `– ${selectedDay.focus}` : ''}
                  </h4>

                  {selectedDay.rest ? (
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {selectedDay.note || 'Rest and recover properly.'}
                    </p>
                  ) : (
                    <ul className="space-y-3 text-sm">
                      {selectedDay.workouts.map((ex, i) => (
                        <li
                          key={i}
                          className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3"
                        >
                          {ex.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </>
          )}

          {/* PROFILE VIEW */}
          {activeView === 'profile' && (
            <div>
              <h3 className="font-semibold mb-4">Profile</h3>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium">Email: </span>
                  {profile?.email || '—'}
                </div>
              </div>
            </div>
          )}

          {/* SETTINGS VIEW */}
          {activeView === 'settings' && (
            <div className="space-y-8">
              <div>
                <h3 className="font-semibold mb-2">Password management</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                  Change your current password. You&apos;ll use the new password next time you login.
                </p>

                <form
                  onSubmit={handlePasswordChange}
                  className="space-y-3 text-sm max-w-md"
                >
                  <div>
                    <label className="block text-xs mb-1">
                      New password
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 rounded-lg px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1">
                      Confirm new password
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 rounded-lg px-3 py-2 text-sm"
                    />
                  </div>

                  {passwordError && (
                    <div className="text-xs text-red-500">
                      {passwordError}
                    </div>
                  )}
                  {passwordMessage && (
                    <div className="text-xs text-green-500">
                      {passwordMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={passwordLoading}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm disabled:opacity-60"
                  >
                    {passwordLoading ? 'Updating...' : 'Update password'}
                  </button>
                </form>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Display preferences</h3>
                <div className="flex items-center justify-between max-w-md border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2">
                  <div>
                    <div className="text-sm">Dark mode</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      Current: {darkMode ? 'Dark' : 'Light'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDarkMode((v) => !v)}
                    className={`w-12 h-6 rounded-full flex items-center px-1 ${
                      darkMode
                        ? 'bg-indigo-600 justify-end'
                        : 'bg-gray-400 justify-start'
                    }`}
                  >
                    <span className="bg-white w-4 h-4 rounded-full shadow" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
