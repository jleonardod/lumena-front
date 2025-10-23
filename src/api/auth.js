export const loginRequest = async (credentials) => {

  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");


  const raw = JSON.stringify({
    "email": credentials.username,
    "password": credentials.password
  });

  const response = await fetch("http://localhost:3000/auth/login", {
    method: 'POST',
    headers: myHeaders,
    body: raw,
    redirect: 'follow'
  })

  if (response.status != 200) throw new Error("Login Erroneo")
  return response.json()
}
