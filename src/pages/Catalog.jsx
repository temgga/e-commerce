import { useMemo, useState } from 'react'
import Filters from '../components/Filters'
import ProductCard from '../components/ProductCard'
import SEO from '../components/SEO'
import { products } from '../data/products'

function usePriceBounds(list) {
  return useMemo(() => {
    const prices = list.map((p) => p.price)
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
    }
  }, [list])
}

export default function Catalog() {
  const priceBounds = usePriceBounds(products)
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('popular')
  const [searchQuery, setSearchQuery] = useState('')
  const [priceRange, setPriceRange] = useState(() => ({
    min: priceBounds.min,
    max: priceBounds.max,
  }))

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    let list = products.filter((p) => {
      const inCategory = category === 'all' || p.category === category
      const inPrice = p.price >= priceRange.min && p.price <= priceRange.max
      const inSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      return inCategory && inPrice && inSearch
    })

    list = [...list].sort((a, b) => {
      switch (sort) {
        case 'price-asc':
          return a.price - b.price
        case 'price-desc':
          return b.price - a.price
        case 'rating':
          return b.rating - a.rating
        case 'popular':
        default:
          return b.popularity - a.popularity
      }
    })

    return list
  }, [category, sort, searchQuery, priceRange])

  return (
    <>
      <SEO
        title="Каталог — NORDCRAFT"
        description="Фильтры по категории и цене, поиск и сортировка. Премиум товары для дома: освещение, текстиль, кухня, декор, мебель."
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <header className="max-w-2xl">
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Каталог
          </h1>
          <p className="mt-3 text-slate-600">
            Используйте поиск и фильтры — корзина сохраняется в браузере между
            визитами.
          </p>
        </header>

        <div className="mt-10 lg:grid lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-10">
          <aside className="mb-8 lg:mb-0">
            <Filters
              category={category}
              onCategoryChange={setCategory}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              priceBounds={priceBounds}
              sort={sort}
              onSortChange={setSort}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          </aside>

          <div>
            <p className="mb-6 text-sm text-slate-500">
              Найдено товаров:{' '}
              <span className="font-semibold text-slate-800">{filtered.length}</span>
            </p>
            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-16 text-center">
                <p className="text-lg font-medium text-slate-800">
                  Ничего не нашлось
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  Сбросьте фильтры или измените поисковый запрос.
                </p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
