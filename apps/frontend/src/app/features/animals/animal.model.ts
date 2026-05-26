/**
 * Animal model for shelter pages.
 * Kept local to the frontend so it does not affect the backend Prisma layer.
 */
export interface Animal {
  /** Unique slug used in /animals/:slug route. */
  slug: string;
  /** Display name, e.g. "Барсик". */
  name: string;
  /** Species used for filters and tone of voice. */
  species: 'Собака' | 'Кошка';
  /** Sex used for verb agreement and badges. */
  sex: 'м' | 'ж';
  /** Free-form age string, e.g. "2 года". */
  age: string;
  /** Short character tags shown as chips on the card. */
  tags: string[];
  /** One-sentence teaser shown on hover or under the name. */
  teaser: string;
  /** Cover photo URL (Unsplash CDN). */
  image: string;
  /** Optional longer story for the detail page. */
  story?: string;
}

export const ANIMALS: Animal[] = [
  {
    slug: 'umka',
    name: 'Умка',
    species: 'Собака',
    sex: 'м',
    age: '2 года',
    tags: ['Игривый', 'Любит детей', 'Привит'],
    teaser: 'Светлый пёс с тихими глазами, ждёт прогулки и человека рядом.',
    image:
      'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=900&q=80&auto=format&fit=crop',
    story:
      'Умку нашли у трассы зимой. Сначала боялся каждого шороха, теперь учится доверять. Любит мяч и долгие прогулки.',
  },
  {
    slug: 'masya',
    name: 'Мася',
    species: 'Кошка',
    sex: 'ж',
    age: '1 год',
    tags: ['Ласковая', 'К лотку приучена', 'Стерилизована'],
    teaser: 'Маленькая пушистая радость, мурлычет уже на руках.',
    image:
      'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=900&q=80&auto=format&fit=crop',
    story:
      'Мася выросла в подвале. Её спасли волонтёры и выходили на молоке из шприца. Сейчас это нежная, любопытная кошка.',
  },
  {
    slug: 'rocky',
    name: 'Рокки',
    species: 'Собака',
    sex: 'м',
    age: '5 лет',
    tags: ['Спокойный', 'Подходит в квартиру', 'Знает команды'],
    teaser: 'Большой и умный, мечтает о хозяине, который любит читать.',
    image:
      'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=900&q=80&auto=format&fit=crop',
    story:
      'Рокки попал в приют после смерти прежней хозяйки. Скучает, но быстро привязывается. Знает базовые команды.',
  },
  {
    slug: 'lisa',
    name: 'Лиса',
    species: 'Кошка',
    sex: 'ж',
    age: '3 года',
    tags: ['Любит окно', 'Тихая', 'Здорова'],
    teaser: 'Рыжая мечтательница, ищет тёплый подоконник.',
    image:
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=900&q=80&auto=format&fit=crop',
    story:
      'Лиса жила во дворе общежития, её спасли перед сносом здания. Любит наблюдать за птицами и людьми.',
  },
  {
    slug: 'tihon',
    name: 'Тихон',
    species: 'Собака',
    sex: 'м',
    age: '7 лет',
    tags: ['Ветеран', 'Любит покой', 'Здоров'],
    teaser: 'Пожилой джентльмен с мудрыми глазами. Хочет тихий вечер и плед.',
    image:
      'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=900&q=80&auto=format&fit=crop',
    story:
      'Тихон долго ждал, пока его заметят. Не любит шум, но обожает медленные прогулки и тёплые руки.',
  },
  {
    slug: 'mila',
    name: 'Мила',
    species: 'Кошка',
    sex: 'ж',
    age: '8 месяцев',
    tags: ['Игривая', 'Дружит с собаками', 'Привита'],
    teaser: 'Маленькая фея с белой грудкой, носится за солнечным зайчиком.',
    image:
      'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=900&q=80&auto=format&fit=crop',
    story:
      'Милу принесла школьница, которая нашла её в коробке. Любит играть с фантиком и спать в ногах.',
  },
  {
    slug: 'bart',
    name: 'Барт',
    species: 'Собака',
    sex: 'м',
    age: '3 года',
    tags: ['Активный', 'Для бегунов', 'Знает поводок'],
    teaser: 'Энерджайзер на четырёх лапах, ищет активную семью.',
    image:
      'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=900&q=80&auto=format&fit=crop',
    story:
      'Барта спасли с заброшенной стройки. Он обожает бег, мяч и воду, без прогулки 2 раза в день не сможет.',
  },
  {
    slug: 'busya',
    name: 'Буся',
    species: 'Кошка',
    sex: 'ж',
    age: '2 года',
    tags: ['Дружелюбная', 'Любит руки', 'Привита'],
    teaser: 'Серо-полосатая мурлыка, обнимет любого, кто погладит.',
    image:
      'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=900&q=80&auto=format&fit=crop',
    story:
      'Бусю принесли соседи, у которых она жила во дворе. Боится громких звуков, любит тёплую коробку.',
  },
];
