import { Link, useLocation } from 'react-router-dom'
import SEO from '../components/SEO'

export default function OrderSuccess() {
  const location = useLocation()
  const state = location.state
  const orderId = state?.orderId
  const name = state?.customerName

  return (
    <>
      <SEO
        title="Заказ оформлен — NORDCRAFT"
        description="Спасибо за заказ. Демонстрационное подтверждение."
        noIndex
      />

      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl text-emerald-600">
          ✓
        </div>
        <h1 className="mt-8 font-[family-name:var(--font-display)] text-3xl font-semibold text-slate-900">
          Заказ принят
        </h1>
        <p className="mt-4 text-slate-600">
          {name
            ? `${name.split(/\s+/)[0]}, спасибо за покупку!`
            : 'Спасибо за покупку!'}
          {' '}Это демонстрационный сценарий: данные не отправлялись на сервер.
        </p>
        {orderId && (
          <p className="mt-4 rounded-xl bg-slate-100 px-4 py-3 font-mono text-sm text-slate-800">
            Номер заказа: {orderId}
          </p>
        )}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/catalog"
            className="inline-flex rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-600"
          >
            В каталог
          </Link>
          <Link
            to="/"
            className="inline-flex rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            На главную
          </Link>
        </div>
      </div>
    </>
  )
}
