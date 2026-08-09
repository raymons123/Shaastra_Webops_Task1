import { useState } from "react"
import { useNavigate } from "react-router-dom"

type LoginProps = {
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>
}

function Login({ setIsLoggedIn }: LoginProps) {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  function handleLogin() {

    if (email === "" || password === "") {
      alert("Enter email and password")
      return
    }

    setIsLoggedIn(true)
    navigate("/")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">

      <div className="bg-white p-8 rounded-xl w-96">

        <h1 className="text-2xl font-bold mb-6">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 mb-4 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-3 mb-4 rounded"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-emerald-500 text-white p-3 rounded"
        >
          Login
        </button>

      </div>

    </div>
  )
}

export default Login