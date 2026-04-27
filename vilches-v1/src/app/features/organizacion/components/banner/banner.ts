import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

@Component({
  selector: 'app-banner',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './banner.html',
  styleUrls: ['./banner.css']
})
export class BannerComponent implements AfterViewInit {

  ngAfterViewInit() {
    // Un solo Swiper que mueve las 3 secciones al mismo tiempo
    new Swiper('.unified-swiper', {
      modules: [Navigation, Pagination, Autoplay],
      loop: true,
      speed: 700,
      autoplay: {
        delay: 4500,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.unified-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
    });
  }
}
