import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Story {
  name: string;
  species: string;
  date: string;
  excerpt: string;
  image: string;
}

const STORIES: Story[] = [
  {
    name: 'Найда',
    species: 'Собака',
    date: 'Март 2024',
    excerpt:
      'Найду нашли с переломом задней лапы. Полгода реабилитации, и она бегает с детьми по парку Чистяковской рощи.',
    image:
      'https://images.unsplash.com/photo-1552053831-71594a27632d?w=1400&q=80&auto=format&fit=crop',
  },
  {
    name: 'Маркиз',
    species: 'Кот',
    date: 'Январь 2024',
    excerpt:
      'Маркиза подбросили зимой в подъезд. Сейчас он живёт у двух студенток, спит на ноутбуке и считает себя главным.',
    image:
      'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=1400&q=80&auto=format&fit=crop',
  },
  {
    name: 'Соня',
    species: 'Собака',
    date: 'Декабрь 2023',
    excerpt:
      'Соня попала к нам после ДТП. Год работы кинолога, и она охраняет дачу в станице, любит детей и грушу с веранды.',
    image:
      'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1400&q=80&auto=format&fit=crop',
  },
  {
    name: 'Зефир',
    species: 'Кот',
    date: 'Октябрь 2023',
    excerpt:
      'Зефир жил во дворе кафе и просил у всех еду. Сейчас его дом это семья из четырёх человек, кошки и собаки. Подружились.',
    image:
      'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=1400&q=80&auto=format&fit=crop',
  },
  {
    name: 'Гром',
    species: 'Собака',
    date: 'Июль 2023',
    excerpt:
      'Грома боялись все, кроме одного волонтёра. Сейчас он живёт в частном доме, охраняет участок и обожает плавать.',
    image:
      'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1400&q=80&auto=format&fit=crop',
  },
  {
    name: 'Луна',
    species: 'Кошка',
    date: 'Май 2023',
    excerpt:
      'Луну спасли с крыши девятиэтажки. Не давалась в руки полгода. Сейчас спит у мамы своей новой хозяйки и мурлычет в три голоса.',
    image:
      'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=1400&q=80&auto=format&fit=crop',
  },
];

@Component({
  selector: 'mb-origins',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="mx-auto max-w-container px-6 lg:px-12 py-16 lg:py-24">
      <header class="mb-16 max-w-2xl">
        <p class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4">
          Счастливые истории
        </p>
        <h1 class="font-display text-h1 leading-tight text-balance">
          Они уже нашли <em class="not-italic text-accent">свой дом</em>.
        </h1>
        <p class="mt-6 text-body-lg text-text-secondary">
          Каждая такая история начиналась с одного человека, который не прошёл
          мимо. Спасибо всем, кто открыл двери.
        </p>
      </header>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        @for (story of stories; track story.name) {
          <article
            class="group overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift hover:border-accent/40"
          >
            <div class="relative aspect-[4/3] overflow-hidden bg-bg-secondary">
              <img
                [src]="story.image"
                [alt]="'История: ' + story.name"
                loading="lazy"
                decoding="async"
                class="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
              />
            </div>
            <div class="p-6">
              <p class="font-mono text-xs uppercase tracking-wider text-text-secondary">
                {{ story.species }} · {{ story.date }}
              </p>
              <h2 class="mt-2 font-display text-h3 leading-tight">
                {{ story.name }}
              </h2>
              <p class="mt-3 text-sm text-text-secondary leading-relaxed">
                {{ story.excerpt }}
              </p>
            </div>
          </article>
        }
      </div>

      <div class="mt-16 rounded-2xl border border-border bg-bg-secondary p-8 lg:p-12 text-center">
        <p class="font-display text-h2 leading-tight">
          А может, следующая история о вас?
        </p>
        <p class="mt-4 text-text-secondary max-w-xl mx-auto">
          Знакомство ни к чему не обязывает. Можно просто прийти, погулять с
          собакой или провести час в кошачьей комнате.
        </p>
        <a
          routerLink="/animals"
          class="mt-8 inline-block rounded-full bg-accent text-white px-6 py-3 text-sm font-medium hover:bg-accent-hover transition-colors"
        >
          Найти своего
        </a>
      </div>
    </section>
  `,
})
export class OriginsComponent {
  protected readonly stories = STORIES;
}
