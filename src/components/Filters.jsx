import { CATEGORIES } from '../data/products'
import { formatNumber } from '../lib/format'

/**
 * Панель фильтров: поиск, категория, диапазон цены (min/max), сортировка.
 */
export default function Filters({
  category,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  priceBounds,
  sort,
  onSortChange,
  searchQuery,
  onSearchChange,
}) {
  const setMin = (v) => {
    const next = Math.min(v, priceRange.max)
    onPriceRangeChange({ ...priceRange, min: next })
  }
  const setMax = (v) => {
    const next = Math.max(v, priceRange.min)
    onPriceRangeChange({ ...priceRange, max: next })
  }

  return (
    <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <label
          htmlFor="catalog-search"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Поиск
        </label>
        <input
          id="catalog-search"
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Название или описание..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none ring-sky-500/30 transition focus:border-sky-400 focus:bg-white focus:ring-4"
          autoComplete="off"
        />
      </div>

      <div>
        <span className="mb-2 block text-sm font-medium text-slate-700">
          Категория
        </span>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onCategoryChange(c.id)}
              className={[
                'rounded-full border px-3 py-1.5 text-sm transition',
                category === c.id
                  ? 'border-sky-500 bg-sky-50 text-sky-900'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300',
              ].join(' ')}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="mb-2 block text-sm font-medium text-slate-700">
          Цена, ₽
        </span>
        <p className="mb-2 text-xs text-slate-500">
          от {formatNumber(priceRange.min)} до {formatNumber(priceRange.max)}
        </p>
        <div className="space-y-3">
          <div>
            <label className="sr-only" htmlFor="price-min">
              Минимальная цена
            </label>
            <input
              id="price-min"
              type="range"
              min={priceBounds.min}
              max={priceBounds.max}
              value={priceRange.min}
              onChange={(e) => setMin(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-sky-500"
            />
          </div>
          <div>
            <label className="sr-only" htmlFor="price-max">
              Максимальная цена
            </label>
            <input
              id="price-max"
              type="range"
              min={priceBounds.min}
              max={priceBounds.max}
              value={priceRange.max}
              onChange={(e) => setMax(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-slate-700"
            />
          </div>
        </div>
        <div className="mt-2 flex justify-between text-xs text-slate-400">
          <span>{formatNumber(priceBounds.min)} ₽</span>
          <span>{formatNumber(priceBounds.max)} ₽</span>
        </div>
      </div>

      <div>
        <label
          htmlFor="catalog-sort"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Сортировка
        </label>
        <select
          id="catalog-sort"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none ring-sky-500/30 focus:ring-4"
        >
          <option value="popular">По популярности</option>
          <option value="price-asc">Цена: по возрастанию</option>
          <option value="price-desc">Цена: по убыванию</option>
          <option value="rating">По рейтингу</option>
        </select>
      </div>
    </div>
  )
}
