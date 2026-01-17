import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { apiFetch } from '../api/http.js'
import useStorageSignal from '../hooks/useStorageSignal.js'

const ProductsContext = createContext(null)

export function ProductsProvider({ children }) {
  const invalidateTick = useStorageSignal((t) => t === 'products')

  const [publicProducts, setPublicProducts] = useState([])
  const [adminProducts, setAdminProducts] = useState([])
  const [loadingPublic, setLoadingPublic] = useState(true)
  const [loadingAdmin, setLoadingAdmin] = useState(false)

  async function loadPublic() {
    setLoadingPublic(true)
    try {
      const data = await apiFetch('/api/products')
      setPublicProducts(data.products || [])
    } finally {
      setLoadingPublic(false)
    }
  }

  async function loadAdmin() {
    setLoadingAdmin(true)
    try {
      const data = await apiFetch('/api/admin/products')
      setAdminProducts(data.products || [])
    } finally {
      setLoadingAdmin(false)
    }
  }

  useEffect(() => {
    loadPublic()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [invalidateTick])

  const value = useMemo(
    () => ({
      publicProducts,
      adminProducts,
      loadingPublic,
      loadingAdmin,
      loadPublic,
      loadAdmin,
      setAdminProducts,
      setPublicProducts,
    }),
    [publicProducts, adminProducts, loadingPublic, loadingAdmin]
  )

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
}

export function useProducts() {
  const ctx = useContext(ProductsContext)
  if (!ctx) throw new Error('useProducts must be used within ProductsProvider')
  return ctx
}
