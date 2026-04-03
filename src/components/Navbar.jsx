import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const linkClass = ({ isActive }) =>
  [
    'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
    isActive
      ? 'bg-slate-900 text-white'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
  ].join(' ')

export default function Navbar() {
  const { totals } = useCart()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2"
          onClick={() => setOpen(false)}
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold tracking-tight text-sky-400"
            aria-hidden
          >
            N
          </span>
          <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-slate-900">
            NORDCRAFT
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Основное меню"
        >
          <NavLink to="/" end className={linkClass}>
            Главная
          </NavLink>
          <NavLink to="/catalog" className={linkClass}>
            Каталог
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            О нас
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/cart"
            className="relative inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 shadow-sm transition hover:border-sky-300 hover:shadow-md"
          >
            <span aria-hidden>🛒</span>
            <span className="hidden sm:inline">Корзина</span>
            {totals.count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-sky-500 px-1 text-[11px] font-bold text-white">
                {totals.count > 99 ? '99+' : totals.count}
              </span>
            )}
          </Link>

          <button
            type="button"
            className="inline-flex rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Меню</span>
            <span aria-hidden>{open ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-slate-100 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <NavLink to="/" end className={linkClass} onClick={() => setOpen(false)}>
              Главная
            </NavLink>
            <NavLink
              to="/catalog"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              Каталог
            </NavLink>
            <NavLink
              to="/about"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              О нас
            </NavLink>
          </div>
        </div>
      )}
    </header>
  )
}
