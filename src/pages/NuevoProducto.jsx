import { useAuth } from "../context/AuthContext"
import { createProduct } from "../api/products"
import { useState } from "react"
import { NavLink } from "react-router-dom"

const NuevoProducto = () => {
  const { token } = useAuth()
  const [ sku, setSku ] = useState("")
  const [ name, setName ] = useState("")
  const [ description, setDescription ] = useState("")
  const [ price, setPrice ] = useState("")
  const [ cost, setCost ] = useState("")
  const [ loading, setLoading ] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try{
      await createProduct({sku, name, description, price, cost}, token)
      alert("Producto creado con éxito")
      setSku("")
      setName("")
      setDescription("")
      setPrice("")
      setCost("")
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
            <h1 className="font-bold text-3xl">Nuevo Producto</h1>
          </div>
          <div className="col-span-2 flex justify-end items-center">
            <NavLink to="/productos" className="bg-red-700 px-8 py-2 text-white font-semibold rounded-lg cursor-pointer hover:bg-red-900 transition-colors"> Volver</NavLink>
          </div>
        </div>
        <div className="grid grid-cols-8 gap-x-2 gap-y-2">
          <div className=" col-span-4">
            <form onSubmit={handleSubmit} className=" flex flex-col gap-4 py-10">
              <div className="w-full grid grid-cols-2 gap-5">
                <input className="w-full border-0 border-b-2 focus:border-[#13678A] bg-gray-200 focus:ring-0 p-2 focus:outline-none transition-colors text-lg " type="text" value={sku} name="sku" onChange={(e) => setSku(e.target.value)} placeholder="SKU" />
                <input className="w-full border-0 border-b-2 focus:border-[#13678A] bg-gray-200 focus:ring-0 p-2 focus:outline-none transition-colors text-lg " type="text" value={name} name="name" onChange={(e) => setName(e.target.value)} placeholder="Nombre del Producto" />
              </div>
              <textarea className="w-full border-0 border-b-2 focus:border-[#13678A] bg-gray-200 focus:ring-0 p-2 focus:outline-none transition-colors text-lg " value={description} name="description" onChange={(e) => setDescription(e.target.value)} placeholder="Descripción" />
              <div className="w-full grid grid-cols-2 gap-5">
                <input className="w-full border-0 border-b-2 focus:border-[#13678A] bg-gray-200 focus:ring-0 p-2 focus:outline-none transition-colors text-lg " type="number" value={price} name="price" onChange={(e) => setPrice(e.target.value)} placeholder="Precio" />
                <input className="w-full border-0 border-b-2 focus:border-[#13678A] bg-gray-200 focus:ring-0 p-2 focus:outline-none transition-colors text-lg "type="number" value={cost} name="cost" onChange={(e) => setCost(e.target.value)} placeholder="Costo" />
              </div>
              <button className="bg-[#13678A] font-semibold text-white py-3 cursor-pointer rounded-sm hover:bg-[#45C4B0] hover:text-black transition-all" type="submit">
                {loading ? <img className="w-[24px]" src="/loading.svg" alt="Cargando..." /> : "Guardar Producto"}
              </button>
            </form>
          </div>
          <div className="bg-[url('https://images.unsplash.com/photo-1560073210-1eb8ea89d4cc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-no-repeat bg-center col-span-4 h-120 rounded-lg shadow-lg" />
        </div>
      </div>
    
  )
}

export default NuevoProducto
