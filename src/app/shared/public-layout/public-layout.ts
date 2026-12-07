import { Component } from '@angular/core';
<<<<<<< HEAD
import { CommonModule } from '@angular/common';
=======
>>>>>>> c94b9cd9d45329ab4aaf178d30e42451a6185b2b
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../navbar/navbar';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-public-layout',
  standalone: true,
<<<<<<< HEAD
  imports: [
    CommonModule,
    RouterOutlet,
    Navbar,
    Footer
  ],
=======
  imports: [RouterOutlet, Navbar, Footer],
>>>>>>> c94b9cd9d45329ab4aaf178d30e42451a6185b2b
  templateUrl: './public-layout.html',
})
export class PublicLayout {}