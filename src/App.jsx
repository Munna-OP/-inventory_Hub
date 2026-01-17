import { Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from './components/layouts/AdminLayout.jsx'
import ClientLayout from './components/layouts/ClientLayout.jsx'
import RequireAuth from './components/routing/RequireAuth.jsx'
import RequireRole from './components/routing/RequireRole.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminLogin from './pages/admin/AdminLogin.jsx'
import AdminProductEdit from './pages/admin/AdminProductEdit.jsx'
import AdminProductNew from './pages/admin/AdminProductNew.jsx'
import AdminProducts from './pages/admin/AdminProducts.jsx'
import Cart from './pages/client/Cart.jsx'
import Checkout from './pages/client/Checkout.jsx'
import Home from './pages/client/Home.jsx'
import Orders from './pages/client/Orders.jsx'
import ProductDetails from './pages/client/ProductDetails.jsx'
import Login from './pages/public/Login.jsx'
import Signup from './pages/public/Signup.jsx'
import ForgotPassword from './pages/public/ForgotPassword.jsx'
import ResetPassword from './pages/public/ResetPassword.jsx'
import NotFound from './pages/public/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<ClientLayout />}>
        <Route index element={<Home />} />
        <Route path="product/:productId" element={<ProductDetails />} />
        <Route path="cart" element={<Cart />} />
        <Route
          path="checkout"
          element={
            <RequireAuth>
              <Checkout />
            </RequireAuth>
          }
        />
        <Route
          path="orders"
          element={
            <RequireAuth>
              <Orders />
            </RequireAuth>
          }
        />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route path="/admin/login" element={<AdminLogin />} />

      <Route
        path="/admin"
        element={
          <RequireAuth>
            <RequireRole role="admin">
              <AdminLayout />
            </RequireRole>
          </RequireAuth>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="products/new" element={<AdminProductNew />} />
        <Route path="products/:productId/edit" element={<AdminProductEdit />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
