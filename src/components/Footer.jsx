import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
              NORDCRAFT
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              Премиум товары для дома и офиса. Курируем коллекции с упором на
              материалы, срок службы и спокойную эстетику Севера.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Навигация
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link className="hover:text-white" to="/catalog">
                  Каталог
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" to="/about">
                  О компании и контакты
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" to="/cart">
                  Корзина
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Связь
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a className="hover:text-white" href="mailto:hello@nordcraft.demo">
                  hello@nordcraft.demo
                </a>
              </li>
              <li>
                <span className="text-slate-400">Москва, демо-витрина</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} NORDCRAFT. Портфолио-проект.</span>
          <span>Оплата и доставка — демонстрационный сценарий.</span>
        </div>
      </div>
    </footer>
  )
}
