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
    <div class="mx-auto max-w-container px-6 lg:px-12 py-16">
      <h1 class="font-display text-h1 mb-12">Корзина</h1>

      <mb-empty-state
        icon="🛒"
        title="Корзина пуста"
        description="Когда вы добавите товар, он появится здесь. Дровер и полная корзина — в спринте 3."
      >
        <a routerLink="/menu">
          <ui-button variant="primary">Смотреть меню →</ui-button>
        </a>
      </mb-empty-state>
    </div>
  `,
})
export class CartPageComponent {}
