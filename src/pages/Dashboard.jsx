import { useAuth } from "../context/AuthContext"
import Sidebar from "../componentes/Sidebar"

const Dashboard = () => {
  const { user, logout } = useAuth()
  return(
    <div className="w-full min-h-screen p-4 bg-gray-100 flex flex-col gap-6">
      <div className="w-full bg-[#13678A] rounded-lg py-4 text-center text-white font-bold">
        <h1 className="-mt-2 text-3xl">Lumena</h1>
      </div>
      <div className="grid grid-cols-10 gap-2">
        <div className="col-span-8">
          <h1 className="font-bold text-3xl">Bienvenido, {user.name}</h1>
        </div>
        <div className="col-span-2 flex justify-end items-center">
          <button onClick={logout} className="bg-red-700 px-8 py-2 text-white font-semibold rounded-lg cursor-pointer hover:bg-red-900 transition-colors">Cerrar Sesión</button>
        </div>
      </div>
      <div className="grid grid-cols-6 gap-x-2 gap-y-2">
        <div className=" col-span-2">
          <Sidebar />
        </div>
        <div className="bg-[url('https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-no-repeat bg-center col-span-4 h-120 rounded-lg shadow-lg">

        </div>
      </div>
    </div>
    
  )
}

export default Dashboard
