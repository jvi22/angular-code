import { Component } from '@angular/core';
import { ScrollDirectionDirective } from '../../shared/directives/scroll-direction.directive';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [ScrollDirectionDirective],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {}
