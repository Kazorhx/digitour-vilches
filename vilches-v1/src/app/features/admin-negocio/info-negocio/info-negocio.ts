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
      span.className = 'badge badge-success me-1 mb-1';
      span.innerHTML = `${val} <span onclick="this.parentElement.remove()" style="cursor:pointer;margin-left:4px">×</span>`;
      container.appendChild(span);
    }
    input.value = '';
  }
}
