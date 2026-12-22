import gsap from 'gsap';

class SliderMini {
  private gallery: HTMLElement;
  private track: HTMLElement;
  private images: HTMLElement[];
  private previous: HTMLElement;
  private next: HTMLElement;
  private currentIndex = 0;
  private stops: number[] = [0];

  constructor(gallery: HTMLElement, track: HTMLElement, previous: HTMLElement, next: HTMLElement) {
    this.gallery = gallery;
    this.track = track;
    this.previous = previous;
    this.next = next;
    this.images = [...track.querySelectorAll<HTMLElement>('.rooms-grid_img-wrap')];

    this.bindControl(previous, -1);
    this.bindControl(next, 1);

    const observer = new ResizeObserver(() => this.measure());
    [gallery, track, ...this.images].forEach((element) => observer.observe(element));
    this.measure();
  }

  private bindControl(control: HTMLElement, step: number) {
    control.setAttribute('role', 'button');
    const activate = (event: Event) => {
      event.preventDefault();
      if (control.getAttribute('aria-disabled') === 'true') return;
      this.currentIndex += step;
      this.render(true);
    };

    control.addEventListener('click', activate);
    control.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') activate(event);
    });
  }

  private measure() {
    const bounds = this.images.map((image) => image.getBoundingClientRect());
    const first = bounds[0];
    const last = bounds[bounds.length - 1];
    if (!first || !last) return;

    // Align the final image's right edge even when images have different widths.
    const overflow = last.right - first.left - this.gallery.getBoundingClientRect().width;
    this.stops = [0];
    if (overflow > 0.5 && bounds.length > 1) {
      for (const image of bounds.slice(1, -1)) {
        const offset = image.left - first.left;
        if (offset > 0 && offset < overflow) this.stops.push(offset);
      }
      this.stops.push(overflow);
    }
    this.currentIndex = Math.min(this.currentIndex, this.stops.length - 1);
    this.render(false);
  }

  private render(animate: boolean) {
    const x = -(this.stops[this.currentIndex] ?? 0);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.to(this.track, {
      x,
      overwrite: true,
      duration: animate && !reducedMotion ? 1 : 0,
      ease: 'power4.out',
    });

    this.setDisabled(this.previous, this.currentIndex === 0);
    this.setDisabled(this.next, this.currentIndex === this.stops.length - 1);
  }

  private setDisabled(control: HTMLElement, disabled: boolean) {
    control.setAttribute('aria-disabled', String(disabled));
    control.tabIndex = disabled ? -1 : 0;
    control.style.opacity = disabled ? '0.4' : '';
    control.style.cursor = disabled ? 'default' : '';
  }
}

export const sliderMini = () => {
  document.querySelectorAll<HTMLElement>('[data-slider-mini]').forEach((root) => {
    const track = root.querySelector<HTMLElement>('.rooms-grid_track');
    const gallery = track?.closest<HTMLElement>('.rooms-grid_gallery') ?? root;
    const previous = root.querySelector<HTMLElement>('[data-slider-control="previous"]');
    const next = root.querySelector<HTMLElement>('[data-slider-control="next"]');
    if (track && previous && next && track.querySelector('.rooms-grid_img-wrap')) {
      new SliderMini(gallery, track, previous, next);
    }
  });
};

export default sliderMini;
