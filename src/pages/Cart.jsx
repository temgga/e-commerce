import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../lib/format'

export default function Cart() {
  const { items, setQuantity, removeFromCart, totals } = useCart()

  return (
    <>
      <SEO
        title="Корзина — NORDCRAFT"
        description="Ваши товары в корзине. Измените количество или перейдите к оформлению заказа."
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-slate-900">
          Корзина
        </h1>
        <p className="mt-2 text-slate-600">
          Данные хранятся в <code className="rounded bg-slate-100 px-1">localStorage</code>{' '}
          этого браузера.
        </p>

        {items.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-16 text-center">
            <p className="text-lg font-medium text-slate-800">Корзина пуста</p>
            <p className="mt-2 text-slate-600">
              Добавьте товары из каталога — они появятся здесь.
            </p>
            <Link
              to="/catalog"
              className="mt-6 inline-flex rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-600"
            >
              В каталог
            </Link>
          </div>
        ) : (
          <div className="mt-10 lg:grid lg:grid-cols-3 lg:gap-10">
            <div className="lg:col-span-2">
              <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
                {items.map(({ product, quantity }) => (
                  <li
                    key={product.id}
                    className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
                  >
                    <img
                      src={product.image}
                      alt=""
                      className="h-28 w-full rounded-xl object-cover sm:h-24 sm:w-32"
                    />
                    <div className="min-w-0 flex-1">
                      <Link
                        to={`/product/${product.id}`}
                        className="font-semibold text-slate-900 hover:text-sky-700"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-1 text-sm text-slate-500">
                        {formatPrice(product.price)} за шт.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                      <div className="flex items-center rounded-lg border border-slate-200">
                        <button
                          type="button"
                          className="px-3 py-1.5 text-slate-600 hover:bg-slate-50"
                          onClick={() =>
                            setQuantity(product.id, quantity - 1)
                          }
                          aria-label="Меньше"
                        >
                          −
                        </button>
                        <span className="min-w-[2rem] text-center text-sm font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          className="px-3 py-1.5 text-slate-600 hover:bg-slate-50"
                          onClick={() =>
                            setQuantity(product.id, quantity + 1)
                          }
                          aria-label="Больше"
                        >
                          +
                        </button>
                      </div>
                      <p className="w-28 text-right text-sm font-semibold text-slate-900">
                        {formatPrice(product.price * quantity)}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="text-sm font-medium text-red-600 hover:text-red-700"
                      >
                        Удалить
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="mt-8 lg:mt-0">
              <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Итого
                </h2>
                <p className="mt-4 text-2xl font-bold text-slate-900">
                  {formatPrice(totals.subtotal)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Доставка рассчитывается на шаге оформления (демо).
                </p>
                <Link
                  to="/checkout"
                  className="mt-6 flex w-full items-center justify-center rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-sky-600"
                >
                  Оформить заказ
                </Link>
                <Link
                  to="/catalog"
                  className="mt-3 flex w-full items-center justify-center rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Продолжить покупки
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </>
  )
}
