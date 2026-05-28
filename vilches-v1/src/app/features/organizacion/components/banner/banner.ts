import { Component, AfterViewInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrganizacionService } from '../../organizacion.service';
import { BannerModel, ModelEventsBanner, ModelPacksBanner, ModelPromotionsBanner } from '../../models/banner.model';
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
  
  private Banner_Service = inject(OrganizacionService);

  public Banner_Events = signal<ModelEventsBanner[]>([]);
  public Banner_Packs = signal<ModelPacksBanner[]>([]);
  public Banner_Promotions = signal<ModelPromotionsBanner[]>([]);

  // ngOnInit()
  // {
  //   this.loadBanner();
  // }
  
  loadBanner(): void
  {
    this.Banner_Service.getBanner().subscribe({
      next: (get_banner) => {
        this.Banner_Events.set(get_banner.data.events);
        // console.log(this.Banner_Events());

        this.Banner_Packs.set(get_banner.data.packs);
        // console.log(this.Banner_Packs());

        this.Banner_Promotions.set(get_banner.data.promotions);
        // console.log(this.Banner_Promotions());
      },
      error: (error_get_banner) => { console.log(error_get_banner); },
    });
  }

  ngAfterViewInit() {
    this.loadBanner();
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
