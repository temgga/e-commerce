import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SEO from '../components/SEO'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../lib/format'

const initial = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  address: '',
  zip: '',
  comment: '',
}

function validate(values) {
  const errors = {}
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Укажите имя и фамилию'
  }
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRe.test(values.email.trim())) {
    errors.email = 'Некорректный e-mail'
  }
  const phoneDigits = values.phone.replace(/\D/g, '')
  if (phoneDigits.length < 10) {
    errors.phone = 'Телефон: минимум 10 цифр'
  }
  if (!values.city.trim()) {
    errors.city = 'Укажите город'
  }
  if (!values.address.trim() || values.address.trim().length < 5) {
    errors.address = 'Укажите адрес доставки'
  }
  const zipRe = /^\d{6}$/
  if (!zipRe.test(values.zip.trim())) {
    errors.zip = 'Индекс: 6 цифр'
  }
  return errors
}

export default function Checkout() {
  const navigate = useNavigate()
  const { items, totals, clearCart } = useCart()
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <SEO title="Оформление заказа — NORDCRAFT" description="Оформление заказа" />
        <h1 className="text-2xl font-semibold text-slate-900">Корзина пуста</h1>
        <p className="mt-2 text-slate-600">Нечего оформлять — сначала добавьте товары.</p>
        <Link
          to="/catalog"
          className="mt-6 inline-flex rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-600"
        >
          В каталог
        </Link>
      </div>
    )
  }

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) {
      setErrors((er) => {
        const next = { ...er }
        delete next[name]
        return next
      })
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    // Имитация сетевого запроса — в реальном проекте здесь был бы POST на API
    window.setTimeout(() => {
      const orderId = `ORD-${Date.now()}`
      clearCart()
      setSubmitting(false)
      navigate('/order-success', {
        replace: true,
        state: {
          orderId,
          customerName: values.fullName.trim(),
        },
      })
    }, 600)
  }

  const inputClass =
    'mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none ring-sky-500/30 focus:border-sky-400 focus:ring-4'

  return (
    <>
      <SEO
        title="Оформление заказа — NORDCRAFT"
        description="Контакты и адрес доставки. Демонстрационная форма с валидацией."
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-slate-900">
          Оформление заказа
        </h1>
        <p className="mt-2 text-slate-600">
          Поля проверяются на клиенте. После отправки откроется экран успеха.
        </p>

        <div className="mt-10 lg:grid lg:grid-cols-3 lg:gap-10">
          <form
            onSubmit={onSubmit}
            className="space-y-5 lg:col-span-2"
            noValidate
          >
            <fieldset className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <legend className="px-1 text-sm font-semibold text-slate-900">
                Контакты
              </legend>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="fullName" className="text-sm font-medium text-slate-700">
                    Имя и фамилия
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    value={values.fullName}
                    onChange={onChange}
                    className={inputClass}
                    autoComplete="name"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium text-slate-700">
                    E-mail
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={onChange}
                    className={inputClass}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="phone" className="text-sm font-medium text-slate-700">
                    Телефон
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={onChange}
                    placeholder="+7 ..."
                    className={inputClass}
                    autoComplete="tel"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                  )}
                </div>
              </div>
            </fieldset>

            <fieldset className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <legend className="px-1 text-sm font-semibold text-slate-900">
                Доставка
              </legend>
              <div className="mt-4 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="city" className="text-sm font-medium text-slate-700">
                      Город
                    </label>
                    <input
                      id="city"
                      name="city"
                      value={values.city}
                      onChange={onChange}
                      className={inputClass}
                      autoComplete="address-level2"
                    />
                    {errors.city && (
                      <p className="mt-1 text-xs text-red-600">{errors.city}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="zip" className="text-sm font-medium text-slate-700">
                      Индекс
                    </label>
                    <input
                      id="zip"
                      name="zip"
                      inputMode="numeric"
                      value={values.zip}
                      onChange={onChange}
                      className={inputClass}
                      autoComplete="postal-code"
                    />
                    {errors.zip && (
                      <p className="mt-1 text-xs text-red-600">{errors.zip}</p>
                    )}
                  </div>
                </div>
                <div>
                  <label htmlFor="address" className="text-sm font-medium text-slate-700">
                    Адрес (улица, дом, квартира)
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    rows={3}
                    value={values.address}
                    onChange={onChange}
                    className={inputClass}
                    autoComplete="street-address"
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-red-600">{errors.address}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="comment" className="text-sm font-medium text-slate-700">
                    Комментарий к заказу{' '}
                    <span className="font-normal text-slate-400">(необязательно)</span>
                  </label>
                  <textarea
                    id="comment"
                    name="comment"
                    rows={2}
                    value={values.comment}
                    onChange={onChange}
                    className={inputClass}
                  />
                </div>
              </div>
            </fieldset>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-slate-900 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:px-10"
            >
              {submitting ? 'Отправка…' : 'Подтвердить заказ'}
            </button>
          </form>

          <aside className="mt-8 lg:mt-0">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Ваш заказ
              </h2>
              <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto text-sm">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex justify-between gap-2">
                    <span className="text-slate-700">
                      {product.name}{' '}
                      <span className="text-slate-400">×{quantity}</span>
                    </span>
                    <span className="shrink-0 font-medium text-slate-900">
                      {formatPrice(product.price * quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-slate-200 pt-4">
                <div className="flex justify-between text-base font-bold text-slate-900">
                  <span>К оплате</span>
                  <span>{formatPrice(totals.subtotal)}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
