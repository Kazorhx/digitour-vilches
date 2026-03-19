import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-packs-negocio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './packs-negocio.html',
  styleUrl: './packs-negocio.css'
})
export class PacksNegocioComponent {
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
