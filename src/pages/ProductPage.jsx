import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import SEO from '../components/SEO'
import StarRating from '../components/StarRating'
import { useCart } from '../context/CartContext'
import { getProductById } from '../data/products'
import { formatPrice } from '../lib/format'

const categoryLabel = {
  lighting: 'Освещение',
  textiles: 'Текстиль',
  kitchen: 'Кухня',
  decor: 'Декор',
  furniture: 'Мебель',
}

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const product = id ? getProductById(id) : undefined
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-semibold text-slate-900">Товар не найден</h1>
        <p className="mt-2 text-slate-600">
          Возможно, ссылка устарела или товар снят с витрины.
        </p>
        <button
          type="button"
          onClick={() => navigate('/catalog')}
          className="mt-6 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-600"
        >
          В каталог
        </button>
      </div>
    )
  }

  const title = `${product.name} — купить в NORDCRAFT`

  const handleAdd = () => {
    addToCart(product, qty)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 2200)
  }

  return (
    <>
      <SEO title={title} description={product.description.slice(0, 160)} />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <nav className="text-sm text-slate-500" aria-label="Хлебные крошки">
          <Link to="/" className="hover:text-sky-600">
            Главная
          </Link>
          <span className="mx-2" aria-hidden>
            /
          </span>
          <Link to="/catalog" className="hover:text-sky-600">
            Каталог
          </Link>
          <span className="mx-2" aria-hidden>
            /
          </span>
          <span className="text-slate-800">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
            <img
              src={product.image}
              alt=""
              className="aspect-square w-full object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-medium text-sky-600">
              {categoryLabel[product.category]}
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              {product.name}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <StarRating value={product.rating} />
              <span className="text-sm text-slate-600">
                {product.rating.toFixed(1)} · популярность {product.popularity}
              </span>
            </div>
            <p className="mt-6 text-3xl font-bold text-slate-900">
              {formatPrice(product.price)}
            </p>
            <p className="mt-6 leading-relaxed text-slate-600">
              {product.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center rounded-xl border border-slate-200 bg-white">
                <button
                  type="button"
                  className="px-4 py-2 text-lg text-slate-600 hover:bg-slate-50"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Уменьшить количество"
                >
                  −
                </button>
                <span className="min-w-[2.5rem] text-center text-sm font-semibold tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  className="px-4 py-2 text-lg text-slate-600 hover:bg-slate-50"
                  onClick={() => setQty((q) => Math.min(99, q + 1))}
                  aria-label="Увеличить количество"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={handleAdd}
                className="min-w-[200px] rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition hover:bg-sky-600"
              >
                {added ? 'Добавлено ✓' : 'В корзину'}
              </button>
              <Link
                to="/cart"
                className="text-sm font-semibold text-sky-600 hover:text-sky-700"
              >
                Перейти в корзину
              </Link>
            </div>

            <ul className="mt-10 space-y-2 border-t border-slate-200 pt-8 text-sm text-slate-600">
              <li>Бесплатный самовывоз — демо.</li>
              <li>Оплата картой при получении — демо.</li>
              <li>Возврат в течение 14 дней — демо.</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}
