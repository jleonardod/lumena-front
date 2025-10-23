import { BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import PrivateRoute from './routes/PrivateRoute'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Productos from './pages/Productos'
import NuevoProducto from './pages/NuevoProducto'
import Usuarios from './pages/Usuarios'
import NuevoUsuario from './pages/NuevoUsuario'


const App = () => {
  return(
    <Router>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/login' element={<Login />} />
        <Route 
          path='/dashboard' 
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } 
        />
        <Route 
          path='/productos' 
          element={
            <PrivateRoute>
              <Productos />
            </PrivateRoute>
          } 
        />
        <Route 
          path='/new-product' 
          element={
            <PrivateRoute>
              <NuevoProducto />
            </PrivateRoute>
          } 
        />
        <Route 
          path='/usuarios' 
          element={
            <PrivateRoute>
              <Usuarios />
            </PrivateRoute>
          } 
        />
        <Route 
          path='/new-usuario' 
          element={
            <PrivateRoute>
              <NuevoUsuario />
            </PrivateRoute>
          } 
        />
        <Route path='/not-authorized' element={<h1>No autorizado</h1>} />
      </Routes>
    </Router>
  )
}

export default App
