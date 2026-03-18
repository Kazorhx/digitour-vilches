import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import Swiper from 'swiper';
import { Pagination, Autoplay, EffectFade } from 'swiper/modules';

@Component({
  selector: 'app-banner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './banner.html',
  styleUrls: ['./banner.css']
})
export class BannerComponent implements AfterViewInit {

  ngAfterViewInit() {
    const baseOptions: any = {
      modules: [Pagination, Autoplay, EffectFade],
      loop: true,
      effect: 'fade',
      fadeEffect: { crossFade: true },
      allowTouchMove: true,
    };

    // Swiper Eventos - cambia cada 3 seg
    new Swiper('.banner-swiper-eventos', {
      ...baseOptions,
      autoplay: { delay: 3000, disableOnInteraction: false },
      pagination: { el: '.banner-dots-eventos', clickable: true },
    });

    // Swiper Panoramas - cambia cada 3.8 seg (desfasado)
    new Swiper('.banner-swiper-panoramas', {
      ...baseOptions,
      autoplay: { delay: 3800, disableOnInteraction: false },
      pagination: { el: '.banner-dots-panoramas', clickable: true },
    });

    // Swiper Promociones - cambia cada 4.6 seg (desfasado)
    new Swiper('.banner-swiper-promociones', {
      ...baseOptions,
      autoplay: { delay: 4600, disableOnInteraction: false },
      pagination: { el: '.banner-dots-promociones', clickable: true },
    });
  }
}
