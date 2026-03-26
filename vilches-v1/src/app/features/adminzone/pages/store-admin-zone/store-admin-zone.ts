import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Inject, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AdminZoneBridgeService } from '../../services/admin-zone-bridge-service';

@Component({
  selector: 'app-store-admin-zone',
  imports: [ReactiveFormsModule],
  templateUrl: './store-admin-zone.html',
  styleUrl: './store-admin-zone.css',
})
export class StoreAdminZone {
  
  private Route_To_Index = inject(Router);
  private Form_Builder = inject(FormBuilder);
  private Bridge_Store = inject(AdminZoneBridgeService);

  Form_Admin!: FormGroup;

  modo_edit = false;

  ngOnInit()
  {
    
    this.Form_Admin = this.Form_Builder.group({
      name: ['', Validators.required],
      telefono: ['', Validators.required],
      email: ['', Validators.required],
      password: ['', Validators.required],
      confirmpassword: ['', Validators.required],
    });
  }
  
  LoadEdition(): void
  {
    this.modo_edit = true;
  }
  
  CancelForm(): void
  {
    this.Bridge_Store.TriggerCancel();
  }
  
  create(): void
  {
    if (this.Form_Admin.invalid)
    {
      return;
    }
    
    // this.Route_To_Index.navigate(['/privatelayout/adminzone/index/']);
  }

  edit(): void
  {}
}
