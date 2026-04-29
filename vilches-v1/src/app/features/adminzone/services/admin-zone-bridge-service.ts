import { Injectable } from '@angular/core';
import { signal } from '@angular/core';
import { ResponseAdminBusiness, ResponseRows } from '../responses/responseadminbusiness';
import { Rows } from '../models/adminzone';

@Injectable({
  providedIn: 'root',
})
export class AdminZoneBridgeService {

  Cancel_Action = signal<boolean>(false);
  Success_Action = signal<string | null>(null);
  Selected_User = signal<Rows | null>(null);
  
  TriggerCancel()
  {
    this.Cancel_Action.set(true);
  }

  ResetCancel()
  {
    this.Cancel_Action.set(false);
  }

  TriggerSuccess(message: string)
  {
    this.Success_Action.set(message);
  }

  ResetSuccess()
  {
    this.Success_Action.set(null);
  }

  TriggerEdit(user: Rows) // SE OCUPA RESPUESTA PARA LOS PARÁMETROS YA QUE TRAE EL ID MENOS LA CONTRASEÑA
  {
    this.Selected_User.set(user);
  }

  ResetUser()
  {
    this.Selected_User.set(null);
  }
}
