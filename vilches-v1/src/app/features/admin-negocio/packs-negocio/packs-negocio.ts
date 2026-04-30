import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PacksService } from './services/packs.service';
import { PackModel } from './models/packs.model';

@Component({
  selector: 'app-packs-negocio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './packs-negocio.html',
  styleUrl: './packs-negocio.css'
})
export class PacksNegocioComponent implements OnInit {
  
  private packsService = inject(PacksService);
  public listaPacks = signal<PackModel[]>([]);
  private idNegocio: number = 1; // ID de ejemplo, debe ser reemplazado por la lógica de sesión real

  ngOnInit(): void {
    this.cargarPacks();
  }

  cargarPacks(): void {
    this.packsService.getPacks(this.idNegocio).subscribe({
      next: (response: any) => {
        this.listaPacks.set(response.data);
        console.log('Packs cargados:', response.data);
      },
      error: (err: any) => {
        console.error('Error al cargar packs', err);
      }
    });
  }
  addPackServicioModal(input: HTMLInputElement): void {
    const val = input.value.trim();
    if (!val) return;
    const container = document.getElementById('packServiciosModal');
    if (container) {
      const span = document.createElement('span');
      span.className = 'badge badge-success me-1';
      span.innerHTML = `${val} <span onclick="this.parentElement.remove()" style="cursor:pointer;margin-left:4px">×</span>`;
      container.appendChild(span);
    }
    input.value = '';
  }
}
