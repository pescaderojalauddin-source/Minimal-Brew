import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header.component';
import { FooterComponent } from './footer.component';
import { ToastHostComponent } from '@shared/ui/toast/toast-host.component';

@Component({
  selector: 'mb-main-layout',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, ToastHostComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <mb-header />
    <main class="min-h-screen pt-20">
      <router-outlet />
    </main>
    <mb-footer />
    <ui-toast-host />
  `,
})
export class MainLayoutComponent {}
