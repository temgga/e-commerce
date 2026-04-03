/**
 * Mock-каталог: премиум товары для дома (ниша — скандинавский lifestyle).
 * Изображения: Unsplash (стабильные прямые ссылки).
 */

export const CATEGORIES = [
  { id: 'all', label: 'Все категории' },
  { id: 'lighting', label: 'Освещение' },
  { id: 'textiles', label: 'Текстиль' },
  { id: 'kitchen', label: 'Кухня' },
  { id: 'decor', label: 'Декор' },
  { id: 'furniture', label: 'Мебель' },
]

export const products = [
  {
    id: 'nc-001',
    name: 'Подвесной светильник Halo 40',
    price: 12990,
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80',
    description:
      'Матовое стекло и латунь. Тёплый свет 2700K, регулируемая высота подвеса. Идеален над обеденным столом.',
    category: 'lighting',
    rating: 4.8,
    popularity: 982,
  },
  {
    id: 'nc-002',
    name: 'Настольная лампа Linnea',
    price: 7490,
    image:
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=80',
    description:
      'Минималистичный дизайн, сенсорное диммирование. Корпус из анодированного алюминия.',
    category: 'lighting',
    rating: 4.6,
    popularity: 756,
  },
  {
    id: 'nc-003',
    name: 'Торшер Arc Nordic',
    price: 18900,
    image:
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
    description:
      'Высота 165 см, абажур из льна. Устойчивое основание из дуба, кабель в тканевой оплётке.',
    category: 'lighting',
    rating: 4.9,
    popularity: 1120,
  },
  {
    id: 'nc-004',
    name: 'Плед Merino Cloud',
    price: 8990,
    image:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    description:
      '100% мериносовая шерсть, плотность 320 г/м². Цвет: натуральный меланж.',
    category: 'textiles',
    rating: 4.7,
    popularity: 1340,
  },
  {
    id: 'nc-005',
    name: 'Комплект постельного белья Satin',
    price: 11200,
    image:
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    description:
      'Египетский хлопок сатин 400 TC. В комплекте: пододеяльник, простыня, 2 наволочки.',
    category: 'textiles',
    rating: 4.8,
    popularity: 890,
  },
  {
    id: 'nc-006',
    name: 'Ковёр Handloom Natural',
    price: 24900,
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
    description:
      'Ручное плетение из шерсти и джута. Размер 200×300 см, нейтральный бежевый тон.',
    category: 'textiles',
    rating: 4.5,
    popularity: 420,
  },
  {
    id: 'nc-007',
    name: 'Набор керамической посуды Clay',
    price: 6590,
    image:
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    description:
      '6 тарелок и 4 миски. Глазурь матовая, пищевой керамика, микроволновка — да.',
    category: 'kitchen',
    rating: 4.6,
    popularity: 2100,
  },
  {
    id: 'nc-008',
    name: 'Чайник электрический Kettle Pro',
    price: 5490,
    image:
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80',
    description:
      'Объём 1,7 л, сталь 304, регулировка температуры 40–100°C, подсветка уровня воды.',
    category: 'kitchen',
    rating: 4.4,
    popularity: 1780,
  },
  {
    id: 'nc-009',
    name: 'Разделочная доска Oak Edge',
    price: 3290,
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
    description:
      'Цельный массив дуба, масло воском. Паз для сока, ручка из нержавеющей стали.',
    category: 'kitchen',
    rating: 4.9,
    popularity: 950,
  },
  {
    id: 'nc-010',
    name: 'Ваза Ceramic Flow',
    price: 4190,
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    description:
      'Ручная керамика, уникальный перелив глазури. Высота 28 см.',
    category: 'decor',
    rating: 4.7,
    popularity: 640,
  },
  {
    id: 'nc-011',
    name: 'Набор свечей Soy Nordic',
    price: 2190,
    image:
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=800&q=80',
    description:
      'Соевый воск, 3 аромата: кедр, лён, морская соль. Время горения до 45 ч каждая.',
    category: 'decor',
    rating: 4.5,
    popularity: 1520,
  },
  {
    id: 'nc-012',
    name: 'Зеркало Round Brass',
    price: 9900,
    image:
      'https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&q=80',
    description:
      'Диаметр 70 см, тонкая латунная окантовка. Крепление на стену, комплект крепежа.',
    category: 'decor',
    rating: 4.8,
    popularity: 710,
  },
  {
    id: 'nc-013',
    name: 'Кресло Lounge Oak',
    price: 45900,
    image:
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80',
    description:
      'Каркас из массива дуба, обивка льняной микс. Глубина посадки 58 см.',
    category: 'furniture',
    rating: 4.9,
    popularity: 380,
  },
  {
    id: 'nc-014',
    name: 'Журнальный столик Nimbus',
    price: 22900,
    image:
      'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800&q=80',
    description:
      'Мраморная столешница, основание из чёрной стали. Ø 80 см, высота 42 см.',
    category: 'furniture',
    rating: 4.6,
    popularity: 520,
  },
  {
    id: 'nc-015',
    name: 'Стеллаж Open Shelf',
    price: 18900,
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    description:
      '5 полок из дуба, металлический каркас. Ширина 100 см, выдерживает до 15 кг на полку.',
    category: 'furniture',
    rating: 4.5,
    popularity: 670,
  },
  {
    id: 'nc-016',
    name: 'Бра Wall Scone Mini',
    price: 4990,
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
    description:
      'Направленный свет для чтения. Поворотный кронштейн, цвет чёрный матовый.',
    category: 'lighting',
    rating: 4.4,
    popularity: 590,
  },
  {
    id: 'nc-017',
    name: 'Полотенца Spa Set',
    price: 3490,
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
    description:
      'Органический хлопок 600 GSM, 4 шт. Размер 70×140 см, цвет stone.',
    category: 'textiles',
    rating: 4.8,
    popularity: 1200,
  },
  {
    id: 'nc-018',
    name: 'Сервировочная доска Slate',
    price: 2790,
    image:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
    description:
      'Натуральный сланец, ручная огранка. Подходит для сыров и холодных закусок.',
    category: 'kitchen',
    rating: 4.3,
    popularity: 880,
  },
  {
    id: 'nc-019',
    name: 'Кашпо Concrete Trio',
    price: 4590,
    image:
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&q=80',
    description:
      'Три размера из фибробетона с дренажным отверстием. Для интерьера и террасы.',
    category: 'decor',
    rating: 4.6,
    popularity: 740,
  },
  {
    id: 'nc-020',
    name: 'Банкетка Bench Soft',
    price: 16900,
    image:
      'https://images.unsplash.com/photo-1503602642458-232111445657?w=800&q=80',
    description:
      'Обивка велюр, ножки дуб. Длина 120 см, внутренний ящик для хранения.',
    category: 'furniture',
    rating: 4.7,
    popularity: 450,
  },
]

export function getProductById(id) {
  return products.find((p) => p.id === id)
}

export function getPopularProducts(limit = 8) {
  return [...products]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit)
}
