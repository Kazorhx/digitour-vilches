import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-eventos-negocio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './eventos-negocio.html',
  styleUrl: './eventos-negocio.css'
})
export class EventosNegocioComponent {
  addCodigoModal(): void {
    const container = document.getElementById('codigosListaModal');
    if (container) {
      const div = document.createElement('div');
      div.className = 'input-group mb-2';
      div.innerHTML = `<input class="form-control" placeholder="Código turista Ej: VLT-00123"><button class="btn btn-outline-danger" onclick="this.parentElement.remove()"><i class="ri-delete-bin-line"></i></button>`;
      container.appendChild(div);
    }
  }
}
