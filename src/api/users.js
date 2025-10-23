export const fetchUsers = async(token) => {
  const myHeaders = new Headers()
  myHeaders.append("Authorization", "Bearer "+token)

  const response = await fetch("http://localhost:3000/users",{
    method: 'GET',
    headers: myHeaders,
    redirect: 'follow'
  })

  if (response.status != 200) throw new Error("Error al obtener usuarios")
  return response.json()
}

export const createUserRequest = async (userData, token) => {
  const myHeaders = new Headers()
  myHeaders.append("Authorization", "Bearer "+token)
  myHeaders.append("Content-Type", "application/json")

  console.log(userData)

  const raw = JSON.stringify({
    "email": userData.email,
    "password": userData.password,
    "password_confirmation": userData.passwordConfirmation,
    "name": userData.name,
    "role_id": userData.roleId
  })

  const response = await fetch("http://localhost:3000/users", {
    method: 'POST',
    headers: myHeaders,
    body: raw,
    redirect: 'follow'
  })
  if (response.status != 201) throw new Error("Error al crear usuario")
  return response.json()  
}
