import { Component } from '@angular/core';

@Component({
  selector: 'app-cartel-vilches',
  imports: [],
  templateUrl: './cartel-vilches.html',
  styleUrl: './cartel-vilches.css',
})
export class CartelVilches {

  modo_edit = false;
  
  edit(): void
  {
    this.modo_edit = true;
  }
  
  EditCancel()
  {
    this.modo_edit = false;
  }
}
