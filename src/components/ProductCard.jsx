import { Link } from 'react-router-dom'
import { formatPrice } from '../lib/format'
import StarRating from './StarRating'

const categoryLabel = {
  lighting: 'Освещение',
  textiles: 'Текстиль',
  kitchen: 'Кухня',
  decor: 'Декор',
  furniture: 'Мебель',
}

export default function ProductCard({ product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-lg">
      <Link
        to={`/product/${product.id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-slate-100"
      >
        <img
          src={product.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-700 shadow-sm backdrop-blur">
          {categoryLabel[product.category] ?? product.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-2 flex items-start justify-between gap-2">
          <Link to={`/product/${product.id}`}>
            <h3 className="text-base font-semibold leading-snug text-slate-900 transition group-hover:text-sky-700">
              {product.name}
            </h3>
          </Link>
        </div>
        <div className="mb-3 flex items-center gap-2">
          <StarRating value={product.rating} className="text-sm" />
          <span className="text-xs text-slate-500">{product.rating.toFixed(1)}</span>
        </div>
        <div className="mt-auto flex items-end justify-between gap-3">
          <p className="text-lg font-bold text-slate-900">
            {formatPrice(product.price)}
          </p>
          <Link
            to={`/product/${product.id}`}
            className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-sky-600 sm:text-sm"
          >
            Подробнее
          </Link>
        </div>
      </div>
    </article>
  )
}
