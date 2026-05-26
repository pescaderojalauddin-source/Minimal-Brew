import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmptyStateComponent } from '@shared/components/empty-state/empty-state.component';
import { ButtonComponent } from '@shared/ui/button/button.component';

@Component({
  selector: 'mb-cart-page',
  standalone: true,
  imports: [EmptyStateComponent, ButtonComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-container px-6 lg:px-12 py-16 lg:py-24">
      <h1 class="font-display text-h1 mb-12">Избранное</h1>

      <mb-empty-state
        icon="💛"
        title="Пока пусто"
        description="Отметьте сердечком хвостиков, которые откликнулись. Они появятся здесь и вы не потеряете их."
      >
        <a routerLink="/animals">
          <ui-button variant="primary">К подопечным</ui-button>
        </a>
      </mb-empty-state>
    </div>
  `,
})
export class CartPageComponent {}
