import SEO from '../components/SEO'

export default function About() {
  return (
    <>
      <SEO
        title="О компании и контакты — NORDCRAFT"
        description="NORDCRAFT — демонстрационный премиум бренд для дома. Контакты и витрина для портфолио."
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-slate-900 sm:text-4xl">
              О компании
            </h1>
            <p className="mt-6 leading-relaxed text-slate-600">
              NORDCRAFT — вымышленный, но проработанный бренд премиум-товаров для
              дома и офиса. Проект создан как портфолио: полноценный фронтенд на
              React + Vite, mock-данные, корзина с{' '}
              <code className="rounded bg-slate-100 px-1 text-sm">localStorage</code>,
              фильтры каталога и сценарий оформления заказа.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Визуально это «живой» коммерческий сайт: насыщенная главная,
              карточки товаров с рейтингом, страница товара и корзина — без
              заглушек «lorem ipsum» на ключевых экранах.
            </p>
            <h2 className="mt-10 text-lg font-semibold text-slate-900">
              Для кого этот кейс
            </h2>
            <ul className="mt-4 list-inside list-disc space-y-2 text-slate-600">
              <li>работодатели и заказчики, которым нужен понятный e-commerce UI;</li>
              <li>демонстрация state management и UX-паттернов без бэкенда;</li>
              <li>основа для дальнейшего подключения API и платежей.</li>
            </ul>
          </div>

          <div className="space-y-8">
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1000&q=80"
                alt=""
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">Контакты</h2>
              <dl className="mt-4 space-y-3 text-sm text-slate-600">
                <div>
                  <dt className="font-medium text-slate-800">E-mail</dt>
                  <dd>
                    <a
                      className="text-sky-600 hover:underline"
                      href="mailto:hello@nordcraft.demo"
                    >
                      hello@nordcraft.demo
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-800">Телефон</dt>
                  <dd>
                    <a className="text-sky-600 hover:underline" href="tel:+78001234567">
                      +7 (800) 123-45-67
                    </a>{' '}
                    <span className="text-slate-400">(демо)</span>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-800">Адрес</dt>
                  <dd>Москва, ул. Примерная, 1 — шоурум по предварительной записи</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-800">Часы работы</dt>
                  <dd>Пн–Пт 10:00–20:00, Сб–Вс 11:00–18:00</dd>
                </div>
              </dl>
            </section>
          </div>
        </div>
      </div>
    </>
  )
}
