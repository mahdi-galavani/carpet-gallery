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
import {
  BLOG_POSTS,
  BlogPost,
  CARPETS,
  CATEGORIES,
  CONTACT_ITEMS,
  Carpet,
  EXHIBITION_SLIDES,
  SOCIAL_CHANNELS,
  WEAVING_CHAPTERS,
} from './data/carpets';

@Component({
  selector: 'app-root',
  imports: [],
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

  readonly slides = EXHIBITION_SLIDES;
  readonly chapters = WEAVING_CHAPTERS;
  readonly carpets = CARPETS;
  readonly schools = CATEGORIES;
  readonly blogPosts = BLOG_POSTS;
  readonly contactItems = CONTACT_ITEMS;
  readonly socialChannels = SOCIAL_CHANNELS;

  readonly currentSlide = signal(0);
  readonly previousSlide = signal<number | null>(null);
  readonly slideDirection = signal<'next' | 'prev'>('next');
  readonly slideshowPaused = signal(false);
  readonly slideTick = signal(0);
  readonly heroParallaxX = signal(0);
  readonly heroParallaxY = signal(0);

  readonly activeChapterIndex = signal(0);
  readonly selectedSchool = signal('همه');
  readonly selectedCarpet = signal<Carpet | null>(null);
  readonly selectedPost = signal<BlogPost | null>(null);

  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);
  readonly activeSection = signal('exhibition');

  readonly activeSlide = computed(() => this.slides[this.currentSlide()]);
  readonly activeChapter = computed(() => this.chapters[this.activeChapterIndex()]);

  readonly filteredCarpets = computed(() => {
    const filter = this.selectedSchool();
    if (filter === 'همه') {
      return this.carpets;
    }
    return this.carpets.filter((c) => c.category === filter);
  });

  readonly activeSchoolMeta = computed(() => {
    const filter = this.selectedSchool();
    if (filter === 'همه') {
      return null;
    }
    return this.schools.find((s) => s.name === filter) ?? null;
  });

  readonly selectedCarpetPosition = computed(() => {
    const carpet = this.selectedCarpet();
    if (!carpet) return null;
    const list = this.filteredCarpets();
    const index = list.findIndex((item) => item.id === carpet.id);
    if (index === -1) return null;
    return { index, total: list.length };
  });

  private timerId: ReturnType<typeof setInterval> | null = null;
  private turnTimeoutId: ReturnType<typeof setTimeout> | null = null;
  private reducedMotion = false;
  private touchStartX = 0;
  private touchStartY = 0;
  private touchStartTime = 0;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.onScroll();

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.reducedMotion = prefersReducedMotion;
    if (!prefersReducedMotion) {
      this.startAutoSlide();
    } else {
      this.slideshowPaused.set(true);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
    );

    requestAnimationFrame(() => {
      document.querySelectorAll('.reveal-block').forEach((el) => observer.observe(el));
    });

    this.destroyRef.onDestroy(() => {
      this.stopAutoSlide();
      if (this.turnTimeoutId !== null) {
        clearTimeout(this.turnTimeoutId);
      }
      observer.disconnect();
    });
  }

  private startAutoSlide(): void {
    this.stopAutoSlide();
    this.timerId = setInterval(() => {
      if (!this.slideshowPaused() && !this.selectedCarpet() && !this.selectedPost()) {
        this.advanceSlide(1);
      }
    }, 6500);
  }

  private stopAutoSlide(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private triggerSlideChange(targetIndex: number, direction: 'next' | 'prev'): void {
    const total = this.slides.length;
    const nextIdx = ((targetIndex % total) + total) % total;
    const prevIdx = this.currentSlide();
    if (nextIdx === prevIdx) return;

    this.slideDirection.set(direction);
    this.previousSlide.set(prevIdx);
    this.currentSlide.set(nextIdx);
    this.slideTick.update((tick) => tick + 1);

    if (this.turnTimeoutId !== null) {
      clearTimeout(this.turnTimeoutId);
    }
    this.turnTimeoutId = setTimeout(() => {
      this.previousSlide.set(null);
      this.turnTimeoutId = null;
    }, 1300);
  }

  private advanceSlide(step: number): void {
    this.triggerSlideChange(this.currentSlide() + step, step >= 0 ? 'next' : 'prev');
  }

  goToSlide(index: number): void {
    const current = this.currentSlide();
    const total = this.slides.length;
    const normalized = ((index % total) + total) % total;
    const direction: 'next' | 'prev' = normalized < current ? 'prev' : 'next';
    this.triggerSlideChange(normalized, direction);
    if (isPlatformBrowser(this.platformId) && !this.slideshowPaused()) {
      this.startAutoSlide();
    }
  }

  nextSlide(): void {
    this.triggerSlideChange(this.currentSlide() + 1, 'next');
    if (isPlatformBrowser(this.platformId) && !this.slideshowPaused()) {
      this.startAutoSlide();
    }
  }

  prevSlide(): void {
    this.triggerSlideChange(this.currentSlide() - 1, 'prev');
    if (isPlatformBrowser(this.platformId) && !this.slideshowPaused()) {
      this.startAutoSlide();
    }
  }

  toggleSlideshow(): void {
    const next = !this.slideshowPaused();
    this.slideshowPaused.set(next);
    if (!next && isPlatformBrowser(this.platformId)) {
      this.slideTick.update((tick) => tick + 1);
      this.startAutoSlide();
    }
  }

  onHeroPointerMove(event: PointerEvent): void {
    if (!isPlatformBrowser(this.platformId) || this.reducedMotion || event.pointerType === 'touch') {
      return;
    }
    const target = event.currentTarget as HTMLElement | null;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    this.heroParallaxX.set(Number(Math.max(-1, Math.min(1, nx)).toFixed(3)));
    this.heroParallaxY.set(Number(Math.max(-1, Math.min(1, ny)).toFixed(3)));
  }

  onHeroPointerLeave(): void {
    this.heroParallaxX.set(0);
    this.heroParallaxY.set(0);
  }

  onHeroTouchStart(event: TouchEvent): void {
    if (event.touches.length !== 1) return;
    const touch = event.touches[0];
    this.touchStartX = touch.clientX;
    this.touchStartY = touch.clientY;
    this.touchStartTime = Date.now();
  }

  onHeroTouchEnd(event: TouchEvent): void {
    if (event.changedTouches.length !== 1) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - this.touchStartX;
    const dy = touch.clientY - this.touchStartY;
    const elapsed = Date.now() - this.touchStartTime;

    if (elapsed > 750 || Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy) * 1.2) {
      return;
    }

    if (dx < 0) {
      this.nextSlide();
    } else {
      this.prevSlide();
    }
  }

  setChapter(index: number): void {
    this.activeChapterIndex.set(index);
  }

  selectSchoolFilter(schoolName: string): void {
    this.selectedSchool.set(schoolName);
  }

  openCarpet(carpet: Carpet): void {
    this.selectedCarpet.set(carpet);
  }

  closeCarpet(): void {
    this.selectedCarpet.set(null);
  }

  openPost(post: BlogPost): void {
    this.selectedPost.set(post);
  }

  closePost(): void {
    this.selectedPost.set(null);
  }

  stepCarpetModal(delta: number): void {
    const current = this.selectedCarpet();
    if (!current) return;
    const list = this.filteredCarpets();
    if (list.length <= 1) return;
    const idx = list.findIndex((item) => item.id === current.id);
    if (idx === -1) return;
    const nextIdx = (idx + delta + list.length) % list.length;
    this.selectedCarpet.set(list[nextIdx]);
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  navigate(event: MouseEvent, id: string): void {
    event.preventDefault();
    this.menuOpen.set(false);
    this.scrollToSection(id);
    if (isPlatformBrowser(this.platformId)) {
      history.replaceState(null, '', `#${id}`);
    }
  }

  private scrollToSection(id: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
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
      this.selectedCarpet.set(null);
      this.selectedPost.set(null);
      this.menuOpen.set(false);
      return;
    }

    if (this.selectedCarpet()) {
      if (event.key === 'ArrowLeft') {
        this.stepCarpetModal(1);
      } else if (event.key === 'ArrowRight') {
        this.stepCarpetModal(-1);
      }
      return;
    }

    if (isPlatformBrowser(this.platformId) && window.scrollY < 450) {
      if (event.key === 'ArrowLeft') {
        this.nextSlide();
      } else if (event.key === 'ArrowRight') {
        this.prevSlide();
      }
    }
  }

  getWhatsappInquiryUrl(carpet: Carpet): string {
    const base =
      this.socialChannels.find((channel) => channel.id === 'whatsapp')?.href ??
      'https://wa.me/989123456789';
    const message = `سلام، برای استعلام قیمت و جزئیات فرش «${carpet.name}» (${carpet.dimensions}) از گالری MAH پیام می‌دهم.`;
    return `${base}?text=${encodeURIComponent(message)}`;
  }

  get telegramHref(): string {
    return (
      this.socialChannels.find((channel) => channel.id === 'telegram')?.href ??
      'https://t.me/mahcarpets'
    );
  }

  get phoneHref(): string {
    return this.contactItems.find((item) => item.id === 'phone')?.href ?? 'tel:+989123456789';
  }

  formatPersianIndex(value: number): string {
    const digits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return String(value)
      .padStart(2, '0')
      .replace(/[0-9]/g, (d) => digits[Number(d)]);
  }
}
