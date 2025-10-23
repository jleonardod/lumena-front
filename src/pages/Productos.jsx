import { useEffect, useState } from "react"
import { useNavigate, NavLink } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { fetchProducts } from "../api/products"

const Productos = () => {
  const [productos, setProductos] = useState([])
  const { token } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    consultarProductos()
  }, [token])

  const consultarProductos = async() => {
    setLoading(true)
    try {
      const data = await fetchProducts(token)
      console.log(data)
      // Normalizar la respuesta: asegurar que `productos` sea siempre un array.
      // Algunas API devuelven { products: [...] } o { data: [...] } o directamente el array.
      const items = Array.isArray(data)
        ? data
        : data && Array.isArray(data.products)
        ? data.products
        : data && Array.isArray(data.data)
        ? data.data
        : []

      setProductos(items)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  

  return (
    <>
      {loading ? (
        <h1>Cargando...</h1>
      ) : (
        <div className="w-full min-h-screen p-4 bg-gray-100 flex flex-col gap-6">
          <div className="w-full bg-[#13678A] rounded-lg py-4 text-center text-white font-bold">
            <h1 className="-mt-2 text-3xl">Lumena</h1>
          </div>
          <div className="grid grid-cols-10 gap-2">
            <div className="col-span-8">
              <h1 className="font-bold text-3xl">Productos</h1>
            </div>
            <div className="col-span-2 flex justify-end items-center">
              <NavLink to="/dashboard" className="bg-red-700 px-8 py-2 text-white font-semibold rounded-lg cursor-pointer hover:bg-red-900 transition-colors"> Volver</NavLink>
            </div>
          </div>
          <div className="grid grid-cols-8 gap-x-2 gap-y-2">
            <div className=" col-span-5">
              <table className="w-full table-fixed border-collapse border border-gray-400" border="1">
                <thead className="bg-[#13678A] text-white">
                  <th className="border border-gray-400 py-2">ID</th>
                  <th className="border border-gray-400">Sku</th>
                  <th className="border border-gray-400">Nombre</th>
                  <th className="border border-gray-400">Precio</th>
                  <th className="border border-gray-400">Costo</th>
                </thead>
                <tbody>
                  {productos.map((item) => (
                    <tr key={item.id} className="text-center hover:bg-gray-200">
                      <td className="font-semibold py-3 border border-gray-400">{item.id}</td>
                      <td className="border border-gray-400">{item.sku}</td>
                      <td className="border border-gray-400">{item.name}</td>
                      <td className="border border-gray-400">{item.price}</td>
                      <td className="border border-gray-400">{item.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <ul>
                
              </ul>
            </div>
            <div className="col-span-3 h-60 rounded-lg shadow-lg">
              <NavLink
                to="/new-product"
                className="block w-full h-full rounded-lg overflow-hidden"
                aria-label="Nuevo Producto"
              >
                <div
                  className="w-full h-full bg-cover bg-center relative"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1760565030283-d199530b41bc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}
                >
                  {/* overlay para mejorar contraste */}
                  <div className="absolute inset-0 bg-black/30" />

                  {/* label centrado */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white text-lg font-semibold drop-shadow">
                      Nuevo Producto
                    </span>
                  </div>
                </div>
              </NavLink>
            </div>
          </div>
        </div>
        
      )}
    </>
  )
}

export default Productos
