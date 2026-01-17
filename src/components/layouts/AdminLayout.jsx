import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../state/authContext.jsx'

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="container" style={{ padding: '22px 0 50px' }}>
      <div className="grid" style={{ gridTemplateColumns: '280px 1fr', alignItems: 'start' }}>
        <aside className="card pad" style={{ position: 'sticky', top: 82 }}>
          <div className="row spread">
            <div>
              <div className="h2">Admin Panel</div>
              <div className="p" style={{ fontSize: 13 }}>
                {user?.email}
              </div>
            </div>
            <span className="badge ok">ADMIN</span>
          </div>

          <div style={{ height: 12 }} />

          <div className="grid">
            <NavLink className="btn" to="/admin">
              Dashboard
            </NavLink>
            <NavLink className="btn" to="/admin/products">
              Products
            </NavLink>
            <NavLink className="btn" to="/">
              Back to shop
            </NavLink>
          </div>

          <div style={{ height: 14 }} />

          <button
            className="btn danger"
            onClick={async () => {
              await logout()
              navigate('/')
            }}
          >
            Logout
          </button>
        </aside>

        <section>
          <Outlet />
        </section>
      </div>

      <style>{`
        @media (max-width: 980px){
          .container > .grid{ grid-template-columns: 1fr !important; }
          aside{ position: relative !important; top: 0 !important; }
        }
      `}</style>
    </div>
  )
}
