import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PrivateNavbar } from '../../../shared/components/private-navbar/private-navbar';
import { Footer } from '../../../shared/components/footer/footer';

@Component({
  selector: 'app-private-layout',
  imports: [RouterOutlet, PrivateNavbar, Footer],
  templateUrl: './private-layout.html',
  styleUrl: './private-layout.css',
})
export class PrivateLayout {

}
