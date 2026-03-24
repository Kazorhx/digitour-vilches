import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Inject, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-store-admin-zone',
  imports: [ReactiveFormsModule],
  templateUrl: './store-admin-zone.html',
  styleUrl: './store-admin-zone.css',
})
export class StoreAdminZone {
  
  private Route_To_Index = inject(Router);
  private Form_Builder = inject(FormBuilder);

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
  
  onSubmit(): void
  {
    if (this.Form_Admin.invalid)
    {
      return;
    }
    
    // this.Route_To_Index.navigate(['/privatelayout/adminzone/index/']);
  }
}
