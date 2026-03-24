import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-info-negocio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './info-negocio.html',
  styleUrl: './info-negocio.css'
})
export class InfoNegocioComponent {
  addServicio(input: HTMLInputElement): void {
    const val = input.value.trim();
    if (!val) return;
    const container = document.getElementById('serviciosContainer');
    if (container) {
      const span = document.createElement('span');
      span.className = 'service-pill me-2 mb-2';
      span.innerHTML = `<i class="ri-check-line me-1"></i> ${val} <span class="remove-btn" onclick="this.parentElement.remove()">&times;</span>`;
      container.appendChild(span);
    }
    input.value = '';
  }
}
