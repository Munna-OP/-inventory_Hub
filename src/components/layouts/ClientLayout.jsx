import { Outlet } from 'react-router-dom'
import ZeptoHeader from '../zepto/ZeptoHeader.jsx'

export default function ClientLayout() {
  return (
    <div className="zepto">
      <ZeptoHeader />

      <main className="z-main">
        <Outlet />
      </main>

      <footer className="z-footer">
        <div className="container z-footer__inner">
          <div>© {new Date().getFullYear()} SHOPPING</div>
          <div className="z-footer__meta">Fast delivery • Fresh picks • Great prices</div>
        </div>
      </footer>
    </div>
  )
}
