import { useAuth } from "../context/AuthContext"
import { createUserRequest } from "../api/users"
import { useState } from "react"
import { NavLink } from "react-router-dom"

const NuevoUsuario = () => {
  const { token } = useAuth()
  const [ email, setEmail ] = useState("")
  const [ name, setName ] = useState("")
  const [ password, setPassword ] = useState("")
  const [ passwordConfirmation, setPasswordConfirmation ] = useState("")
  const [ roleId, setRoleId ] = useState("")
  const [ loading, setLoading ] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try{
      await createUserRequest({email, name, password, passwordConfirmation, roleId}, token)
      alert("Usuario creado con éxito")
      setEmail("")
      setName("")
      setPassword("")
      setPasswordConfirmation("")
      setRoleId("")
    }catch(err){
      console.error(err)
    }finally{
      setLoading(false)
    }
    
    
  }

  return(
      <div className="w-full min-h-screen p-4 bg-gray-100 flex flex-col gap-6">
        <div className="w-full bg-[#13678A] rounded-lg py-4 text-center text-white font-bold">
          <h1 className="-mt-2 text-3xl">Lumena</h1>
        </div>
        <div className="grid grid-cols-10 gap-2">
          <div className="col-span-8">
            <h1 className="font-bold text-3xl">Nuevo Usuario</h1>
          </div>
          <div className="col-span-2 flex justify-end items-center">
            <NavLink to="/usuarios" className="bg-red-700 px-8 py-2 text-white font-semibold rounded-lg cursor-pointer hover:bg-red-900 transition-colors"> Volver</NavLink>
          </div>
        </div>
        <div className="grid grid-cols-8 gap-x-2 gap-y-2">
          <div className=" col-span-4">
            <form onSubmit={handleSubmit} className=" flex flex-col gap-4 py-24">
              <div className="w-full grid grid-cols-2 gap-5">
                <input className="w-full border-0 border-b-2 focus:border-[#13678A] bg-gray-200 focus:ring-0 p-2 focus:outline-none transition-colors text-lg " type="email" value={email} name="email" onChange={(e) => setEmail(e.target.value)} placeholder="Correo Electronico" />
                <input className="w-full border-0 border-b-2 focus:border-[#13678A] bg-gray-200 focus:ring-0 p-2 focus:outline-none transition-colors text-lg " type="text" value={name} name="name" onChange={(e) => setName(e.target.value)} placeholder="Nombre del usuario" />
              </div>
              <div className="w-full grid grid-cols-2 gap-5">
                <input className="w-full border-0 border-b-2 focus:border-[#13678A] bg-gray-200 focus:ring-0 p-2 focus:outline-none transition-colors text-lg " type="password" value={password} name="password" onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña" />
                <input className="w-full border-0 border-b-2 focus:border-[#13678A] bg-gray-200 focus:ring-0 p-2 focus:outline-none transition-colors text-lg " type="password" value={passwordConfirmation} name="passwordConfirmation" onChange={(e) => setPasswordConfirmation(e.target.value)} placeholder="Confirmar Contraseña" />
              </div>
              <div className="w-full grid grid-cols-2 gap-5">
                <select className="w-full border-0 border-b-2 focus:border-[#13678A] bg-gray-200 focus:ring-0 p-2 focus:outline-none transition-colors text-lg " name="roleId" onChange={(e) => setRoleId(e.target.value)}>
                  <option value="">Selecciona un rol</option>
                  <option value="1">Administrador</option>
                  <option value="3">Usuario</option>
                </select>
                {/*<input className="w-full border-0 border-b-2 focus:border-[#13678A] bg-gray-200 focus:ring-0 p-2 focus:outline-none transition-colors text-lg " type="text" value={roleId} name="roleId" onChange={(e) => setRoleId(e.target.value)} placeholder="Role Id" />+*/}
                <button className="bg-[#13678A] font-semibold text-white py-3 cursor-pointer rounded-sm hover:bg-[#45C4B0] hover:text-black transition-all" type="submit">
                  {loading ? <img className="w-[24px]" src="/loading.svg" alt="Cargando..." /> : "Guardar Usuario"}
                </button>
              </div>
              
            </form>
          </div>
          <div className="bg-[url('https://images.unsplash.com/photo-1560073210-1eb8ea89d4cc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-no-repeat bg-center col-span-4 h-120 rounded-lg shadow-lg" />
        </div>
      </div>
    
  )
}

export default NuevoUsuario
