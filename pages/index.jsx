import React, { useState } from 'react'
import { useRouter } from 'next/router'
import supabase from '../lib/supabaseClient'

export default function AuthPage() {
  const router = useRouter()
  const [mode, setMode] = useState('signup')
  const [showSSE, setShowSSE] = useState(true)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  function switchMode(m) {
    setError('')
    setMessage('')
    setMode(m)
    setShowSSE(m === 'login')
  }

  // SIGNUP
  async function handleSignup(e) {
    e.preventDefault()
    setError('')
    setMessage('')

    if (!fullName || !email || !password) {
      setError('Please fill all required fields.')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      if (!supabase) {
        // demo fallback
        await new Promise((r) => setTimeout(r, 700))
        setMessage('Sign up simulated. Redirecting...')
        setTimeout(() => router.push('/dashboard'), 800)
        return
      }

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName, phone } }
      })

      if (error) throw error

      const userId = data?.user?.id
      if (userId) {
        await supabase.from('profiles').insert([
          { id: userId, full_name: fullName, email, phone }
        ])
      }

      setMessage('Sign up successful! Redirecting...')
      setTimeout(() => router.push('/dashboard'), 700)
    } catch (err) {
      setError(err.message || 'Signup failed.')
    } finally {
      setLoading(false)
    }
  }

  // LOGIN
  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    setMessage('')

    if (!loginEmail || !loginPassword) {
      setError('Enter email & password.')
      return
    }

    setLoading(true)
    try {
      if (!supabase) {
        await new Promise((r) => setTimeout(r, 700))
        setMessage('Login simulated. Redirecting...')
        setTimeout(() => router.push('/dashboard'), 700)
        return
      }

      const { error } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password: loginPassword
      })

      if (error) throw error

      setMessage('Login successful! Redirecting...')
      setTimeout(() => router.push('/dashboard'), 700)
    } catch (err) {
      setError(err.message || 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="hidden md:flex flex-col items-center justify-center bg-white rounded-2xl shadow-lg p-10">
          <div className="text-4xl font-extrabold mb-2">S.S.E</div>
          <div className="text-sm uppercase tracking-[0.2em] mb-6">STRENGTH · STAMINA · ENDURANCE</div>
          <div className="w-48 h-48 bg-gradient-to-tr from-indigo-500 via-pink-500 to-yellow-400 rounded-full shadow-inner flex items-center justify-center text-white font-bold text-xl">Personal Trainer</div>
          <p className="mt-6 text-center text-gray-600">Build habits, track progress, and crush your goals.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold">{mode === 'signup' ? 'Create your account' : 'Welcome back'}</h2>
            <div className="text-sm text-gray-500">Demo • Free</div>
          </div>

          {mode === 'login' && showSSE && (
            <div className="mb-4 p-4 border-l-4 border-indigo-500 bg-indigo-50 rounded">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-bold text-indigo-700">S.S.E</div>
                  <div className="text-sm text-indigo-600">STRENGTH · STAMINA · ENDURANCE</div>
                </div>
                <button onClick={() => setShowSSE(false)} className="text-indigo-700 font-bold px-2 rounded hover:bg-indigo-100">✕</button>
              </div>
              <p className="mt-2 text-sm text-indigo-700">Welcome back — log in to continue your fitness journey.</p>
            </div>
          )}

          {error && <div className="mb-4 text-sm text-red-600">{error}</div>}
          {message && <div className="mb-4 text-sm text-green-600">{message}</div>}

          {mode === 'signup' ? (
            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Full name</label>
                <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-1 w-full px-4 py-2 border rounded-lg" placeholder="Your full name" />
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="mt-1 w-full px-4 py-2 border rounded-lg" placeholder="you@example.com" />
              </div>
              <div>
                <label className="text-sm font-medium">Phone (optional)</label>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 w-full px-4 py-2 border rounded-lg" placeholder="+91 9xxxxxxxxx" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium">Password</label>
                  <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="mt-1 w-full px-4 py-2 border rounded-lg" placeholder="Create a password" />
                </div>
                <div>
                  <label className="text-sm font-medium">Confirm Password</label>
                  <input value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} type="password" className="mt-1 w-full px-4 py-2 border rounded-lg" placeholder="Confirm password" />
                </div>
              </div>
              <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold bg-gradient-to-r from-indigo-600 to-pink-500 text-white">{loading ? 'Creating account...' : 'Sign Up'}</button>
              <div className="text-center text-sm text-gray-600">Already a user? <button type="button" onClick={() => switchMode('login')} className="text-indigo-600 font-medium">Login</button></div>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Email</label>
                <input value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} type="email" className="mt-1 w-full px-4 py-2 border rounded-lg" placeholder="you@example.com" />
              </div>
              <div>
                <label className="text-sm font-medium">Password</label>
                <input value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} type="password" className="mt-1 w-full px-4 py-2 border rounded-lg" placeholder="Your password" />
              </div>
              <div className="flex items-center justify-between text-sm">
                <button type="button" className="text-indigo-600 font-medium">Forgot password?</button>
                <div className="text-gray-500">Demo • No payment</div>
              </div>
              <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold bg-gradient-to-r from-indigo-600 to-pink-500 text-white">{loading ? 'Signing in...' : 'Login'}</button>
              <div className="text-center text-sm text-gray-600">New here? <button type="button" onClick={() => switchMode('signup')} className="text-indigo-600 font-medium">Create account</button></div>
            </form>
          )}

          <div className="mt-6 border-t pt-4 text-center text-sm text-gray-500">Or continue with
            <div className="mt-3 flex gap-3 justify-center">
              <button className="px-4 py-2 border rounded-lg w-32">Google</button>
              <button className="px-4 py-2 border rounded-lg w-32">Apple</button>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 text-xs text-gray-500">© {new Date().getFullYear()} S.S.E — Personal Trainer (Demo)</div>
    </div>
  )
}
