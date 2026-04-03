import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

export default function NotFound() {
  return (
    <>
      <SEO
        title="Страница не найдена — NORDCRAFT"
        description="Запрашиваемая страница не существует."
        noIndex
      />
      <div className="mx-auto max-w-lg px-4 py-24 text-center sm:px-6">
        <p className="text-6xl font-bold text-slate-200">404</p>
        <h1 className="mt-4 text-2xl font-semibold text-slate-900">
          Страница не найдена
        </h1>
        <p className="mt-2 text-slate-600">
          Проверьте адрес или вернитесь на главную.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-600"
        >
          На главную
        </Link>
      </div>
    </>
  )
}
