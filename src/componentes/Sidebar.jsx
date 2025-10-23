import { NavLink } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const Sidebar = () => {
  const { user } = useAuth()

  const menuItems = {
    "admin": [
      { to: "/productos", label: "Productos", bg: "https://images.unsplash.com/photo-1573855619003-97b4799dcd8b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
      { to: "/usuarios", label: "Usuarios", bg: "https://images.unsplash.com/photo-1758274251689-a1d85909bc23?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
    ],
    "staff" : [
      { to: "/productos", label: "Productos", bg: "https://images.unsplash.com/photo-1573855619003-97b4799dcd8b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
    ]
  }

  const items = menuItems[user.role] || []

  return(
    <nav className="p-4">
      <ul className="flex flex-col gap-4 mt-3">
        {items.map((item) => (
          <li
            className="hover:shadow-xl transition-all h-52 rounded-lg shadow-lg overflow-hidden"
            key={item.to}
          >
            <NavLink
              to={item.to}
              className="block w-full h-full"
              aria-label={item.label}
            >
              <div
                className="w-full h-full bg-cover bg-center relative"
                style={{ backgroundImage: `url(${item.bg})` }}
              >
                {/* overlay para mejorar contraste */}
                <div className="absolute inset-0 bg-black/30" />

                {/* label centrado */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white text-lg font-semibold drop-shadow">
                    {item.label}
                  </span>
                </div>
              </div>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Sidebar
