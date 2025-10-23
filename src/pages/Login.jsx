import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import { useNavigate, Navigate } from "react-router-dom"

const Login = () => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const { login, user, token } = useAuth()
  const navigate = useNavigate()

  if(user && token){
    return <Navigate to="/dashboard" />
  }

  const handleSubmit = async(e) => {
    e.preventDefault()
    setLoading(true)
    try{
      await login({ username, password})
      navigate("/dashboard")
      setExitoso(true)
    }catch(err){
      setError(true)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex min-w-screen bg-[url('https://plus.unsplash.com/premium_photo-1672883551901-caa4758abba7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] overflow-x-hidden overflow-y-hidden md:px-16 md:py-10 bg-cover bg-no-repeat bg-center">
      <div className="w-full bg-black/60 backdrop-blur-sm md:grid md:grid-cols-5 flex flex-col gap-2 px-2 md:px-0">
        <div className="md:col-span-3 flex flex-col md:justify-center md:items-left text-center md:text-left py-10 md:pt-0 md:pl-16 md:pr-24 text-white gap-y-4">
          <h2 className="font-bold md:text-7xl text-4xl">Bienvenido a <span className="text-[#13678A]">Lumena</span></h2>
          <p className="font-semibold leading-4 hidden md:block">Un solo lugar para explorar y gestionar tus productos y hacer crecer todos tus sueños, trabajando en comunidad</p>
        </div>
        <div className="col-span-2 flex flex-col justify-center md:py-0 py-24 bg-black/40 backdrop-blur px-10 gap-y-16 text-white">
          <div className="flex flex-col gap-y-6 ">
            <div className="flex flex-col gap-y-3">
              <h1 className="font-bold md:text-5xl text-4xl text-left">Ingresa ahora</h1>
              <p>Por favor ingresa tus credenciales</p>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-y-4">
              <input className={`w-full bg-transparent border-0 border-b-2 ${error ? "border-red-800" : "border-white"} focus:border-[#13678A] focus:ring-0 p-2 focus:outline-none transition-colors text-lg font-semibold`} type="email" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Email"/>
              <input className={`w-full bg-transparent border-0 border-b-2 ${error ? "border-red-800" : "border-white"} focus:border-[#13678A] focus:ring-0 p-2 focus:outline-none transition-colors text-lg font-semibold`} type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña" />
              {error ? <span className="text-red-800 font-semibold text-lg text-center">Credenciales incorrectas</span> : null}
              <button className="font-semibold bg-[#13678A] rounded-sm h-12 text-lg cursor-pointer hover:bg-[#45C4B0] transition-all flex justify-center items-center hover:text-black" type="submit">
                {loading ? <img className="w-[24px]" src="/loading.svg" alt="Cargando..." /> : "Iniciar Sesión"}
              </button>
            </form>
          </div>
          <div className="w-full text-center font-semibold flex flex-col gap-y-2">
          </div>
        </div>
        
      </div>
    </div>
    
  )
}

export default Login
