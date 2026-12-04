import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
})
export class Navbar {
  open = signal(false);
  links = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Actuality', path: '/actuality' },
    { label: 'About', path: '/about' },
  ];
  toggle() { this.open.update(v => !v); }
  close() { this.open.set(false); }
}