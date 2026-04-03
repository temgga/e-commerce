import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { getProductById } from '../data/products'

const STORAGE_KEY = 'nordcraft-cart-v1'

const CartContext = createContext(null)

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .map((row) => {
        const product = getProductById(row.id)
        if (!product || typeof row.quantity !== 'number' || row.quantity < 1)
          return null
        return { product, quantity: Math.min(row.quantity, 99) }
      })
      .filter(Boolean)
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadInitialState)

  useEffect(() => {
    const serializable = items.map(({ product, quantity }) => ({
      id: product.id,
      quantity,
    }))
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable))
  }, [items])

  const addToCart = useCallback((product, quantity = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id)
      const q = Math.min(Math.max(1, quantity), 99)
      if (idx === -1) return [...prev, { product, quantity: q }]
      const next = [...prev]
      next[idx] = {
        ...next[idx],
        quantity: Math.min(next[idx].quantity + q, 99),
      }
      return next
    })
  }, [])

  const removeFromCart = useCallback((productId) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId))
  }, [])

  const setQuantity = useCallback((productId, quantity) => {
    if (quantity < 1) {
      setItems((prev) => prev.filter((i) => i.product.id !== productId))
      return
    }
    const q = Math.min(Math.max(1, quantity), 99)
    setItems((prev) =>
      prev.map((i) =>
        i.product.id === productId ? { ...i, quantity: q } : i,
      ),
    )
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const totals = useMemo(() => {
    const count = items.reduce((acc, i) => acc + i.quantity, 0)
    const subtotal = items.reduce(
      (acc, i) => acc + i.product.price * i.quantity,
      0,
    )
    return { count, subtotal }
  }, [items])

  const value = useMemo(
    () => ({
      items,
      addToCart,
      removeFromCart,
      setQuantity,
      clearCart,
      totals,
    }),
    [items, addToCart, removeFromCart, setQuantity, clearCart, totals],
  )

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  )
}

/** Колокация хука с провайдером — удобно для портфолио; Fast Refresh допускает исключение. */
// eslint-disable-next-line react-refresh/only-export-components -- see above
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
