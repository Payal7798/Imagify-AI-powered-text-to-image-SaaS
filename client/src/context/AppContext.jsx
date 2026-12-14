import { createContext, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export const AppContext = createContext()

export const AppContextProvider = (props) => {
  const [user, setUser] = useState(null)
  const [showLogin, setShowLogin] = useState(false)
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [credit, setCredit] = useState(0)

  const backendUrl = import.meta.env.VITE_BACKEND_URL
  const navigate = useNavigate()   // ✅ FIXED: add parentheses to get actual function

  const loadCreditsData = async () => {
  try {
    console.log("➡️ loadCreditsData running. token:", token)

    const { data } = await axios.get(`${backendUrl}/api/user/credits`, {
      // use Authorization Bearer if your backend expects it.
      // If your backend reads req.headers.token instead, change to { token }
      headers: { Authorization: `Bearer ${token}` },
    })

    console.log('🔍 Credits API Response:', data)

    if (data && data.success) {
      // support both shapes (data.credits) and (data.user.credits)
      const resolvedCredits = data.credits ?? data.user?.credits ?? 0
      setCredit(resolvedCredits)
      setUser(data.user ?? null)
      console.log("✅ setCredit ->", resolvedCredits, "setUser ->", data.user)
    } else {
      console.warn("⚠️ Credits API returned success:false or invalid shape", data)
      // keep credit as-is (do not overwrite to 0) so you can see previous value
      // optionally set to 0 if you want to force
      // setCredit(0)
    }
  } catch (error) {
    console.error('Credit fetch error:', error)
    toast.error(error.response?.data?.message || error.message)
  }
}


  const generateImage = async (prompt) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/image/generate-image`,   // ✅ FIXED: wrong endpoint path
        { prompt },
       { headers: { Authorization: `Bearer ${token}` } }

      )

      if (data.success) {
        await loadCreditsData()
        return data.resultImage
      } else {
        toast.error(data.message)
        await loadCreditsData()
        if (data.creditBalance === 0) {
          navigate('/buy')
        }
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken('')
    setUser(null)
    setCredit(0)
  }

  useEffect(() => {
    if (token) {
      loadCreditsData()
    }
  }, [token])

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token)
    }
  }, [token])

  const value = {
    user,
    setUser,
    showLogin,
    setShowLogin,
    backendUrl,
    token,
    setToken,
    credit,
    setCredit,
    loadCreditsData,
    logout,
    generateImage,
  }

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  )
}

export default AppContextProvider
