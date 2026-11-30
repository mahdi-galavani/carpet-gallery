import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.scss',
  host: {
    '(window:scroll)': 'onScroll()',
    '(document:keydown)': 'onKeydown($event)',
  },
})
export class App implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);

  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);
  readonly activeSection = signal('exhibition');
  readonly currentUrl = signal(this.router.url || '/');

  readonly isHomeRoute = computed(() => {
    const url = this.currentUrl().split('?')[0].split('#')[0];
    return url === '' || url === '/';
  });

  ngOnInit(): void {
    const sub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((event) => {
        this.currentUrl.set(event.urlAfterRedirects || event.url);
        this.menuOpen.set(false);
        if (!this.isHomeRoute()) {
          this.activeSection.set('products');
        }
      });

    this.destroyRef.onDestroy(() => sub.unsubscribe());

    if (isPlatformBrowser(this.platformId)) {
      this.onScroll();
    }
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  navigate(event: MouseEvent, id: string): void {
    event.preventDefault();
    this.menuOpen.set(false);

    if (!this.isHomeRoute()) {
      this.router.navigate(['/'], { fragment: id === 'top' ? undefined : id });
      return;
    }

    this.scrollToSection(id);
    if (isPlatformBrowser(this.platformId)) {
      history.replaceState(null, '', id === 'top' ? '/' : `#${id}`);
    }
  }

  private scrollToSection(id: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (id === 'top') {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: reduced ? 'instant' : 'smooth',
      block: 'start',
    });
  }

  onScroll(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (!this.isHomeRoute()) {
      this.scrolled.set(true);
      this.activeSection.set('products');
      return;
    }

    const threshold = Math.min(260, Math.max(120, window.innerHeight * 0.45));
    this.scrolled.set(window.scrollY > threshold);

    const ids = ['contact', 'blog', 'about', 'products', 'exhibition'];
    const marker = window.scrollY + 140;
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= marker) {
        this.activeSection.set(id);
        break;
      }
    }
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.menuOpen.set(false);
    }
  }
}
