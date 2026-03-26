import { Injectable } from '@angular/core';
import { signal } from '@angular/core';
import { ResponseAdminBusiness } from '../responses/responseadminbusiness';

@Injectable({
  providedIn: 'root',
})
export class AdminZoneBridgeService {

  Cancel_Action = signal<boolean>(false);
  Success_Action = signal<string | null>(null);
  Selected_User = signal<ResponseAdminBusiness | null>(null);
  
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

  TriggerEdit(user: ResponseAdminBusiness) // SE OCUPA RESPUESTA PARA LOS PARÁMETROS YA QUE TRAE EL ID MENOS LA CONTRASEÑA
  {
    this.Selected_User.set(user);
  }

  ResetUser()
  {
    this.Selected_User.set(null);
  }
}
