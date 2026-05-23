import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeroSection } from './sections/hero.section';
import { AboutSection } from './sections/about.section';
import { FeaturedSection } from './sections/featured.section';
import { BrewTeaserSection } from './sections/brew-teaser.section';
import { NewsletterSection } from './sections/newsletter.section';
import { MarqueeComponent } from '@shared/ui/marquee/marquee.component';

@Component({
  selector: 'mb-home',
  standalone: true,
  imports: [
    HeroSection,
    AboutSection,
    FeaturedSection,
    BrewTeaserSection,
    NewsletterSection,
    MarqueeComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <mb-hero />
    <mb-marquee
      [items]="[
        'Freshly roasted',
        'Single origin',
        'Honest pricing',
        'Brewed slowly',
        'Small batches',
        'Hand-picked beans'
      ]"
      ariaLabel="Our promises"
    />
    <mb-about-section />
    <mb-featured-section />
    <mb-brew-teaser />
    <mb-newsletter-section />
  `,
})
export class HomeComponent {}
