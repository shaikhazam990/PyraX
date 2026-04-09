// Handles redirect from Google OAuth — extracts token and stores it
import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AuthCallback() {
  const [params]  = useSearchParams()
  const { login } = useAuth()
  const navigate  = useNavigate()

  useEffect(() => {
    const token = params.get('token')
    if (token) {
      login(token)
      navigate('/', { replace: true })
    } else {
      navigate('/login?error=no_token', { replace: true })
    }
  }, [])

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center">
      <div className="text-center">
        <div className="text-4xl mb-4 animate-spin">🔥</div>
        <p className="font-mono text-fire-orange tracking-widest text-sm">AUTHENTICATING...</p>
      </div>
    </div>
  )
}
