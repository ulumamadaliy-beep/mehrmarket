export interface Product {
  id: string;
  name_uz: string;
  name_ru: string;
  name_en: string;
  price: number;
  image: string;
  season_uz: string;
  season_ru: string;
  season_en: string;
  sizes: string[];
  category: 'clothes' | 'toys' | 'shoes';
  description_uz: string;
  description_ru: string;
  description_en: string;
}

export const products: Product[] = [
{
  id: '1',
  name_uz: 'Paxta romper to\'plam',
  name_ru: 'Хлопковый комплект ромпер',
  name_en: 'Cotton Romper Set',
  price: 189000,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_16c3507c2-1772263474047.png",
  season_uz: 'Yoz',
  season_ru: 'Лето',
  season_en: 'Summer',
  sizes: ['56', '62', '68', '74', '80'],
  category: 'clothes',
  description_uz: "100% organik paxta. Chaqaloq terisiga yumshoq va qulay. Rangsiz bo'yoq ishlatilmagan.",
  description_ru: '100% органический хлопок. Мягкий и удобный для кожи малыша. Без синтетических красителей.',
  description_en: '100% organic cotton. Soft and comfortable for baby skin. No synthetic dyes used.'
},
{
  id: '2',
  name_uz: 'Qish termal kostyum',
  name_ru: 'Зимний термальный костюм',
  name_en: 'Winter Thermal Suit',
  price: 345000,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_101cd32fb-1777645125408.png",
  season_uz: 'Qish',
  season_ru: 'Зима',
  season_en: 'Winter',
  sizes: ['68', '74', '80', '86', '92'],
  category: 'clothes',
  description_uz: "Issiq va yengil qish kostyumi. Tashqi sovuqdan ishonchli himoya. Fermoar bilan qulay kiyish.",
  description_ru: 'Тёплый и лёгкий зимний костюм. Надёжная защита от холода. Удобная молния.',
  description_en: 'Warm and lightweight winter suit. Reliable cold protection. Convenient zipper.'
},
{
  id: '3',
  name_uz: 'Bahor libosi to\'plam',
  name_ru: 'Весенний комплект платья',
  name_en: 'Spring Dress Set',
  price: 225000,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_12ad144db-1777645118543.png",
  season_uz: 'Bahor',
  season_ru: 'Весна',
  season_en: 'Spring',
  sizes: ['62', '68', '74', '80'],
  category: 'clothes',
  description_uz: "Nozik gul naqshli bahor libosi. Yumshoq modal mato. Qizlar uchun ideal.",
  description_ru: 'Весеннее платье с нежным цветочным принтом. Мягкая модальная ткань. Идеально для девочек.',
  description_en: 'Spring dress with delicate floral print. Soft modal fabric. Ideal for girls.'
},
{
  id: '4',
  name_uz: 'Kuz kombinzon',
  name_ru: 'Осенний комбинезон',
  name_en: 'Autumn Overalls',
  price: 275000,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1232185fd-1773162756006.png",
  season_uz: 'Kuz',
  season_ru: 'Осень',
  season_en: 'Autumn',
  sizes: ['74', '80', '86', '92', '98'],
  category: 'clothes',
  description_uz: "Kuz uchun issiq kombinzon. Qalin va chidamli mato. Oson kiyish uchun yonbosh fermoar.",
  description_ru: 'Тёплый осенний комбинезон. Плотная и прочная ткань. Боковая молния для удобства.',
  description_en: 'Warm autumn overalls. Thick and durable fabric. Side zipper for easy dressing.'
},
{
  id: '5',
  name_uz: 'Yoz ko\'ylak to\'plam',
  name_ru: 'Летний комплект платьев',
  name_en: 'Summer Dress Collection',
  price: 195000,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_183a119dd-1765220546993.png",
  season_uz: 'Yoz',
  season_ru: 'Лето',
  season_en: 'Summer',
  sizes: ['56', '62', '68', '74'],
  category: 'clothes',
  description_uz: "Engil va nafis yoz ko'ylaklari to'plami. Muslin mato. 2 dona to'plamda.",
  description_ru: 'Лёгкая и изящная коллекция летних платьев. Муслиновая ткань. Набор из 2 штук.',
  description_en: 'Light and elegant summer dress collection. Muslin fabric. Set of 2.'
},
{
  id: '6',
  name_uz: 'Organik pijama to\'plam',
  name_ru: 'Органическая пижама набор',
  name_en: 'Organic Pajama Set',
  price: 165000,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_18898fc9b-1765125019904.png",
  season_uz: 'Har mavsum',
  season_ru: 'Все сезоны',
  season_en: 'All Seasons',
  sizes: ['56', '62', '68', '74', '80', '86'],
  category: 'clothes',
  description_uz: "Organik paxta pijama. Tunda qulay uyqu uchun. Gipoallergen bo'yoq.",
  description_ru: 'Органическая хлопковая пижама. Для комфортного ночного сна. Гипоаллергенный краситель.',
  description_en: 'Organic cotton pajama. For comfortable night sleep. Hypoallergenic dye.'
}];


export const getProductById = (id: string): Product | undefined =>
products.find((p) => p.id === id);

export const getRelatedProducts = (id: string, limit = 3): Product[] =>
products.filter((p) => p.id !== id).slice(0, limit);