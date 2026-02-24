import { Directive, HostBinding, OnInit, OnDestroy, NgZone } from '@angular/core';

@Directive({
  selector: '[appScrollDirection]',
  standalone: true
})
export class ScrollDirectionDirective implements OnInit, OnDestroy {
  @HostBinding('class.navbar-hidden') isHidden = false;

  private lastScrollTop = 0;
  private scrollThreshold = 50;
  private boundScrollHandler: () => void;

  constructor(private ngZone: NgZone) {
    this.boundScrollHandler = this.onScroll.bind(this);
  }

  ngOnInit() {
    // Navbar starts visible
    this.isHidden = false;
    
    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.boundScrollHandler, { passive: true });
    });
  }

  private onScroll() {
    const scrollTop = window.scrollY;

    // Always show navbar when at top
    if (scrollTop <= 0) {
      if (this.isHidden) {
        this.ngZone.run(() => {
          this.isHidden = false;
        });
      }
      this.lastScrollTop = scrollTop;
      return;
    }

    // Only hide when scrolling down past threshold
    if (scrollTop > this.lastScrollTop) {
      // Scrolling down
      if (!this.isHidden && scrollTop - this.lastScrollTop > this.scrollThreshold) {
        this.ngZone.run(() => {
          this.isHidden = true;
        });
      }
    } else {
      // Scrolling up - always show
      if (this.isHidden) {
        this.ngZone.run(() => {
          this.isHidden = false;
        });
      }
    }

    this.lastScrollTop = scrollTop;
  }

  ngOnDestroy() {
    window.removeEventListener('scroll', this.boundScrollHandler);
  }
}
