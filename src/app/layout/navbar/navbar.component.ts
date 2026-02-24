import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollDirectionDirective } from '../../shared/directives/scroll-direction.directive';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [ScrollDirectionDirective, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {}
