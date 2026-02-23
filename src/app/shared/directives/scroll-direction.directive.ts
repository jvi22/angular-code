import { Directive, HostBinding, OnInit, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appScrollDirection]',
  standalone: true
})
export class ScrollDirectionDirective implements OnInit, OnDestroy {
  @HostBinding('class.navbar-hidden') isHidden = false;

  private lastScrollTop = 0;

  ngOnInit() {
    window.addEventListener('scroll', this.onScroll.bind(this));
  }

  private onScroll() {
    const scrollTop = window.scrollY;

    if (scrollTop > this.lastScrollTop) {
      // Scrolling down
      this.isHidden = true;
    } else {
      // Scrolling up
      this.isHidden = false;
    }

    this.lastScrollTop = scrollTop;
  }

  ngOnDestroy() {
    window.removeEventListener('scroll', this.onScroll.bind(this));
  }
}
