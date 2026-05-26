import { useState } from 'react'
import { auth } from '../firebase'

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider
} from 'firebase/auth'

function Auth({ theme }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLogin, setIsLogin] = useState(true)

  const provider = new GoogleAuthProvider()

  async function handleAuth() {
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password)
      } else {
        await createUserWithEmailAndPassword(auth, email, password)
      }
    } catch (err) {
      alert(err.message)
    }
  }

  async function handleGoogle() {
    try {
      await signInWithPopup(auth, provider)
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: theme.bg }}
    >
      <div
        className="w-full max-w-md p-8 rounded-3xl"
        style={{
          background: theme.card,
          border: `1px solid ${theme.border}`,
          boxShadow: '0 10px 40px rgba(0,0,0,0.08)'
        }}
      >
        <div className="text-center mb-8">
          <h1
            className="text-4xl font-semibold mb-2"
            style={{ color: theme.text }}
          >
            LifeOS 🩷
          </h1>

          <p
            className="text-sm"
            style={{ color: theme.subtext }}
          >
            Your cozy productivity space
          </p>
        </div>

        <div className="flex flex-col gap-4">

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="px-4 py-3 rounded-xl outline-none text-sm"
            style={{
              background: theme.input,
              border: `1px solid ${theme.border}`,
              color: theme.text
            }}
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="px-4 py-3 rounded-xl outline-none text-sm"
            style={{
              background: theme.input,
              border: `1px solid ${theme.border}`,
              color: theme.text
            }}
          />

          <button
            onClick={handleAuth}
            className="py-3 rounded-xl font-medium transition-all hover:scale-[1.02]"
            style={{
              background: '#7C3AED',
              color: 'white'
            }}
          >
            {isLogin ? 'Login' : 'Create Account'}
          </button>

          <button
            onClick={handleGoogle}
            className="py-3 rounded-xl font-medium transition-all"
            style={{
              background: theme.input,
              border: `1px solid ${theme.border}`,
              color: theme.text
            }}
          >
            Continue with Google
          </button>

          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm mt-2"
            style={{ color: theme.subtext }}
          >
            {isLogin
              ? "Don't have an account? Sign up"
              : 'Already have an account? Login'}
          </button>

        </div>
      </div>
    </div>
  )
}

export default Auth