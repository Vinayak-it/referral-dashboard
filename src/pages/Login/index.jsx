import {useState} from 'react'
import {Navigate, useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'

import {LOGIN_API} from '../../constants/apiUrls'

import './index.css'

const Login = () => {
  const navigate = useNavigate()
  
  const token = Cookies.get('jwt_token')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  if (token) {
    return <Navigate to="/" replace />
}

  const onSubmitForm = async event => {
    event.preventDefault()

    const userDetails = {
      email,
      password,
    }

    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(LOGIN_API, options)

      const data = await response.json()

      if (response.ok) {
        Cookies.set('jwt_token', data.data.token)

        navigate('/')
      } else {
        setErrorMsg(data.message)
      }
    } catch  {
      setErrorMsg('Something went wrong')
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="logo">Go Business</h1>

        <p className="tagline">
          Sign in to open your referral dashboard.
        </p>

        <form onSubmit={onSubmitForm}>
          <div className="input-group">
            <label htmlFor="email">Email</label>

            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={event => setEmail(event.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={event => setPassword(event.target.value)}
            />
          </div>

          {errorMsg && (
            <p className="error-message">{errorMsg}</p>
          )}

          <button type="submit" className="login-btn">
            Sign in
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login