export const fetchProducts = async(token) => {
  const myHeaders = new Headers()
  myHeaders.append("Authorization", "Bearer "+token)

  const response = await fetch("http://localhost:3000/products",{
    method: 'GET',
    headers: myHeaders,
    redirect: 'follow'
  })

  if (response.status != 200) throw new Error("Error al obtener productos")
  return response.json()
}

export const createProduct = async(producto, token) => {
  const myHeaders = new Headers()
  myHeaders.append("Authorization", "Bearer "+token)
  myHeaders.append("Content-Type", "application/json")
  console.log(producto)
  
  const raw = JSON.stringify(producto)
  
  const response = await fetch("http://localhost:3000/products", {
    method: 'POST',
    headers: myHeaders,
    body: raw,
    redirect: 'follow'
  })
  if (response.status != 201) throw new Error("Error al crear producto")
  return response.json()  
}
