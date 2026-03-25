import { Injectable } from '@angular/core';
import { signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AdminZoneBridgeService {

  Cancel_Action = signal<boolean>(false);
  
  TriggerCancel()
  {
    this.Cancel_Action.set(true);
  }

  ResetCancel()
  {
    this.Cancel_Action.set(false);
  }
}
