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
import { Router, RouterLink } from '@angular/router';
import {
  BLOG_POSTS,
  BlogPost,
  CARPETS,
  CATEGORIES,
  CONTACT_ITEMS,
  EXHIBITION_SLIDES,
  GALLERY_PILLARS,
  SOCIAL_CHANNELS,
  WEAVING_CHAPTERS,
} from '../data/carpets';

@Component({
  selector: 'app-gallery-home',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './gallery-home.html',
  host: {
    '(document:keydown)': 'onKeydown($event)',
    '(document:pointerup)': 'onLineHoldEnd()',
    '(document:pointercancel)': 'onLineHoldEnd()',
  },
})
export class GalleryHome implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);

  readonly slides = EXHIBITION_SLIDES;
  readonly chapters = WEAVING_CHAPTERS;
  readonly pillars = GALLERY_PILLARS;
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
  readonly selectedPost = signal<BlogPost | null>(null);
  readonly exhibitionTourIndex = signal<number | null>(null);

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

  readonly tourCarpet = computed(() => {
    const idx = this.exhibitionTourIndex();
    if (idx === null) return null;
    return this.carpets[idx] ?? null;
  });

  private timerId: ReturnType<typeof setInterval> | null = null;
  private turnTimeoutId: ReturnType<typeof setTimeout> | null = null;
  private reducedMotion = false;
  private touchStartX = 0;
  private touchStartY = 0;
  private touchStartTime = 0;
  private tourTouchStartX = 0;
  private tourTouchStartY = 0;
  private isHoldingLine = false;
  private justEndedHold = false;
  private holdGuardTimeoutId: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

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
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    );

    requestAnimationFrame(() => {
      document.querySelectorAll('.reveal-block').forEach((el) => observer.observe(el));
    });

    this.destroyRef.onDestroy(() => {
      this.stopAutoSlide();
      if (this.turnTimeoutId !== null) {
        clearTimeout(this.turnTimeoutId);
      }
      if (this.holdGuardTimeoutId !== null) {
        clearTimeout(this.holdGuardTimeoutId);
      }
      observer.disconnect();
    });
  }

  private startAutoSlide(): void {
    this.stopAutoSlide();
    this.timerId = setInterval(() => {
      if (!this.slideshowPaused() && this.exhibitionTourIndex() === null && !this.selectedPost()) {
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

  onLineHoldStart(index: number, event: PointerEvent): void {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }
    this.isHoldingLine = true;
    const current = this.currentSlide();
    const total = this.slides.length;
    const normalized = ((index % total) + total) % total;
    const direction: 'next' | 'prev' = normalized < current ? 'prev' : 'next';

    this.slideshowPaused.set(true);
    this.stopAutoSlide();
    this.triggerSlideChange(normalized, direction);
  }

  onLineHoldEnd(): void {
    if (!this.isHoldingLine) {
      return;
    }
    this.isHoldingLine = false;
    this.justEndedHold = true;
    if (this.holdGuardTimeoutId !== null) {
      clearTimeout(this.holdGuardTimeoutId);
    }
    this.holdGuardTimeoutId = setTimeout(() => {
      this.justEndedHold = false;
      this.holdGuardTimeoutId = null;
    }, 60);

    if (!this.reducedMotion) {
      this.slideshowPaused.set(false);
      this.slideTick.update((tick) => tick + 1);
      if (isPlatformBrowser(this.platformId)) {
        this.startAutoSlide();
      }
    }
  }

  goToSlide(index: number): void {
    if (this.justEndedHold) {
      return;
    }
    const current = this.currentSlide();
    const total = this.slides.length;
    const normalized = ((index % total) + total) % total;
    const direction: 'next' | 'prev' = normalized < current ? 'prev' : 'next';
    this.triggerSlideChange(normalized, direction);
    if (!this.reducedMotion) {
      this.slideshowPaused.set(false);
      this.slideTick.update((tick) => tick + 1);
      if (isPlatformBrowser(this.platformId)) {
        this.startAutoSlide();
      }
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

  openPost(post: BlogPost): void {
    this.selectedPost.set(post);
  }

  closePost(): void {
    this.selectedPost.set(null);
  }

  openDigitalExhibition(startIndex = 0): void {
    const safeIdx = ((startIndex % this.carpets.length) + this.carpets.length) % this.carpets.length;
    this.exhibitionTourIndex.set(safeIdx);
  }

  closeDigitalExhibition(): void {
    this.exhibitionTourIndex.set(null);
  }

  stepExhibitionTour(delta: number): void {
    const current = this.exhibitionTourIndex();
    if (current === null) return;
    const total = this.carpets.length;
    this.exhibitionTourIndex.set((current + delta + total) % total);
  }

  openTourArtworkPage(slug: string): void {
    this.exhibitionTourIndex.set(null);
    this.router.navigate(['/artwork', slug]);
  }

  onTourTouchStart(event: TouchEvent): void {
    if (event.touches.length !== 1) return;
    this.tourTouchStartX = event.touches[0].clientX;
    this.tourTouchStartY = event.touches[0].clientY;
  }

  onTourTouchEnd(event: TouchEvent): void {
    if (event.changedTouches.length !== 1) return;
    const dx = event.changedTouches[0].clientX - this.tourTouchStartX;
    const dy = event.changedTouches[0].clientY - this.tourTouchStartY;
    if (Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    if (dx < 0) {
      this.stepExhibitionTour(1);
    } else {
      this.stepExhibitionTour(-1);
    }
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.exhibitionTourIndex.set(null);
      this.selectedPost.set(null);
      return;
    }

    if (this.exhibitionTourIndex() !== null) {
      if (event.key === 'ArrowLeft') {
        this.stepExhibitionTour(1);
      } else if (event.key === 'ArrowRight') {
        this.stepExhibitionTour(-1);
      }
      return;
    }

    if (isPlatformBrowser(this.platformId) && window.scrollY < 450 && !this.selectedPost()) {
      if (event.key === 'ArrowLeft') {
        this.nextSlide();
      } else if (event.key === 'ArrowRight') {
        this.prevSlide();
      }
    }
  }

  formatPersianIndex(value: number): string {
    const digits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return String(value)
      .padStart(2, '0')
      .replace(/[0-9]/g, (d) => digits[Number(d)]);
  }
}
