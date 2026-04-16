import { Component } from '@angular/core';

@Component({
  selector: 'app-cartel-vilches',
  imports: [],
  templateUrl: './cartel-vilches.html',
  styleUrl: './cartel-vilches.css',
})
export class CartelVilches {

  modo_edit = false;
  
  LoadForm(): void
  {
    this.modo_edit = true;
  }

  edit(): void
  {
    this.modo_edit = false;
  }
  
  EditCancel()
  {
    this.modo_edit = false;
  }
}
