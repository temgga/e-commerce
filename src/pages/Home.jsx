import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import SEO from '../components/SEO'
import { getPopularProducts } from '../data/products'

const popular = getPopularProducts(8)

export default function Home() {
  return (
    <>
      <SEO
        title="NORDCRAFT — премиум товары для дома и офиса"
        description="Курируем освещение, текстиль, кухню и мебель в спокойной скандинавской эстетике. Доставка по России, гарантия качества."
      />

      <section className="relative overflow-hidden bg-slate-900 text-white">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/85 to-slate-900/40" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-300">
            Демо интернет-магазин
          </p>
          <h1 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Дом, в который хочется возвращаться
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">
            Подборка предметов с акцентом на материалы и долговечность: свет,
            текстиль, кухня и предметы декора — без визуального шума.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/catalog"
              className="inline-flex items-center justify-center rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-400"
            >
              Перейти в каталог
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              О бренде
            </Link>
          </div>
          <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
            {[
              ['20+', 'позиций в каталоге'],
              ['4.7', 'средний рейтинг'],
              ['48 ч', 'отправка заказа'],
              ['2 года', 'гарантия на свет'],
            ].map(([k, v]) => (
              <div key={v}>
                <dt className="text-2xl font-bold text-white sm:text-3xl">{k}</dt>
                <dd className="mt-1 text-xs text-slate-400 sm:text-sm">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-slate-900 sm:text-3xl">
              Популярное сейчас
            </h2>
            <p className="mt-2 max-w-xl text-slate-600">
              Чаще всего выбирают для новых интерьеров и обновления кухни.
            </p>
          </div>
          <Link
            to="/catalog"
            className="text-sm font-semibold text-sky-600 hover:text-sky-700"
          >
            Смотреть всё →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-slate-900">
              Почему NORDCRAFT
            </h2>
            <ul className="mt-6 space-y-4 text-slate-600">
              <li className="flex gap-3">
                <span className="mt-1 text-sky-500" aria-hidden>
                  ✓
                </span>
                <span>
                  Прозрачные характеристики: материалы, габариты, тип патрона —
                  без маркетинговой «воды».
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 text-sky-500" aria-hidden>
                  ✓
                </span>
                <span>
                  Единая визуальная линия: спокойные тона и фактуры, которые
                  легко сочетать между собой.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 text-sky-500" aria-hidden>
                  ✓
                </span>
                <span>
                  Корзина и оформление работают полностью на клиенте — удобно для
                  портфолио и демонстрации UX.
                </span>
              </li>
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=80"
              alt=""
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
            <p className="absolute bottom-4 left-4 right-4 text-sm font-medium text-white">
              Коллекция освещения и декора — в каталоге
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
