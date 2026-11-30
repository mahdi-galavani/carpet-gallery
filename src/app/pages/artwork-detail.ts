import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { CARPETS, CONTACT_ITEMS, Carpet, SOCIAL_CHANNELS } from '../data/carpets';

@Component({
  selector: 'app-artwork-detail',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './artwork-detail.html',
  host: {
    '(document:keydown)': 'onKeydown($event)',
  },
})
export class ArtworkDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly titleService = inject(Title);
  private readonly platformId = inject(PLATFORM_ID);

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: '' },
  );

  readonly carpets = CARPETS;
  readonly angleLabels = ['نمای اصلی اثر', 'حضور در فضا', 'جزئیات بافت'];

  readonly activeImageIndex = signal(0);
  readonly zoomActive = signal(false);
  readonly zoomOriginX = signal(50);
  readonly zoomOriginY = signal(50);

  readonly carpet = computed<Carpet>(() => {
    const currentSlug = this.slug();
    return this.carpets.find((c) => c.slug === currentSlug) ?? this.carpets[0];
  });

  readonly currentIndex = computed(() => {
    const current = this.carpet();
    return Math.max(0, this.carpets.findIndex((c) => c.id === current.id));
  });

  readonly prevCarpet = computed(() => {
    const idx = this.currentIndex();
    const total = this.carpets.length;
    return this.carpets[(idx - 1 + total) % total];
  });

  readonly nextCarpet = computed(() => {
    const idx = this.currentIndex();
    const total = this.carpets.length;
    return this.carpets[(idx + 1) % total];
  });

  readonly relatedCarpets = computed(() => {
    const current = this.carpet();
    return this.carpets.filter((c) => c.id !== current.id).slice(0, 3);
  });

  readonly activeImageUrl = computed(() => {
    const gallery = this.carpet().gallery;
    const idx = this.activeImageIndex();
    return gallery[idx] ?? this.carpet().image;
  });

  constructor() {
    effect(() => {
      const current = this.carpet();
      this.activeImageIndex.set(0);
      this.zoomActive.set(false);
      this.zoomOriginX.set(50);
      this.zoomOriginY.set(50);
      this.titleService.setTitle(`${current.name} | گالری MAH`);

      if (isPlatformBrowser(this.platformId)) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    });
  }

  selectAngle(index: number): void {
    this.activeImageIndex.set(index);
    this.zoomActive.set(false);
  }

  toggleZoom(): void {
    this.zoomActive.update((z) => !z);
    if (!this.zoomActive()) {
      this.zoomOriginX.set(50);
      this.zoomOriginY.set(50);
    }
  }

  onStagePointerMove(event: PointerEvent): void {
    if (!this.zoomActive() || event.pointerType === 'touch') {
      return;
    }
    const target = event.currentTarget as HTMLElement | null;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(5, Math.min(95, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(5, Math.min(95, ((event.clientY - rect.top) / rect.height) * 100));
    this.zoomOriginX.set(Number(x.toFixed(1)));
    this.zoomOriginY.set(Number(y.toFixed(1)));
  }

  onStagePointerLeave(): void {
    if (this.zoomActive()) {
      this.zoomOriginX.set(50);
      this.zoomOriginY.set(50);
    }
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowLeft') {
      this.router.navigate(['/artwork', this.nextCarpet().slug]);
    } else if (event.key === 'ArrowRight') {
      this.router.navigate(['/artwork', this.prevCarpet().slug]);
    }
  }

  getWhatsappInquiryUrl(carpet: Carpet): string {
    const base =
      SOCIAL_CHANNELS.find((channel) => channel.id === 'whatsapp')?.href ??
      'https://wa.me/989123456789';
    const message = `سلام، برای استعلام قیمت و جزئیات «${carpet.name}» (${carpet.dimensions}) از گالری MAH پیام می‌دهم.`;
    return `${base}?text=${encodeURIComponent(message)}`;
  }

  get telegramHref(): string {
    return (
      SOCIAL_CHANNELS.find((channel) => channel.id === 'telegram')?.href ??
      'https://t.me/mahcarpets'
    );
  }

  get phoneHref(): string {
    return CONTACT_ITEMS.find((item) => item.id === 'phone')?.href ?? 'tel:+989123456789';
  }

  formatPersianIndex(value: number): string {
    const digits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return String(value)
      .padStart(2, '0')
      .replace(/[0-9]/g, (d) => digits[Number(d)]);
  }
}
