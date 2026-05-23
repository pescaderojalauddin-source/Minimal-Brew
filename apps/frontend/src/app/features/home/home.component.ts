import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeroSection } from './sections/hero.section';
import { AboutSection } from './sections/about.section';
import { FeaturedSection } from './sections/featured.section';
import { BrewTeaserSection } from './sections/brew-teaser.section';
import { NewsletterSection } from './sections/newsletter.section';

@Component({
  selector: 'mb-home',
  standalone: true,
  imports: [
    HeroSection,
    AboutSection,
    FeaturedSection,
    BrewTeaserSection,
    NewsletterSection,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <mb-hero />
    <mb-about-section />
    <mb-featured-section />
    <mb-brew-teaser />
    <mb-newsletter-section />
  `,
})
export class HomeComponent {}
