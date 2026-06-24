import { Component } from '@angular/core';
import { AdminZoneService } from '../../services/admin-zone-service';
import { Inject, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-register-admin',
  imports: [ReactiveFormsModule],
  templateUrl: './register-admin.html',
  styleUrl: './register-admin.css',
})
export class RegisterAdmin {

  private Register_Admin_Business_Service = inject(AdminZoneService);
  private Form_Builder_Register_Admin_Business = inject(FormBuilder);
  private readonly Register_Admin_Business_Activated_Route = inject(ActivatedRoute);
  private Register_Admin_Router = inject(Router);
  
  Form_Group_Register_Admin_Business!: FormGroup;

  Success_Message = '';
  Error_Message = '';
  
  token: string = '';
  
  ngOnInit(): void
  {
    this.Register_Admin_Business_Activated_Route.queryParamMap.subscribe(param_token => {
      this.token = param_token.get('token') ?? '';
    });

    this.Form_Group_Register_Admin_Business = this.Form_Builder_Register_Admin_Business.group({
      name: ['', [Validators.required]],
      password: ['', [Validators.required]],
      token: this.token,
    });
  }
  
  RegisterAdminBusiness(): void
  {
    this.Register_Admin_Business_Service.RegisterAdminBusiness(this.Form_Group_Register_Admin_Business.getRawValue()).subscribe({
      next: (post_register_admin_business) => {

        this.Success_Message = post_register_admin_business.message;

        setTimeout(() => {
          this.Success_Message = '';
        }, 3000);

        console.log(post_register_admin_business);

        this.Register_Admin_Router.navigate(['']);
      },
      error: (error_post_register_admin_business) => {

        this.Error_Message = error_post_register_admin_business.error?.message + '! Campos inválidos';

        setTimeout(() => {
          this.Error_Message = '';
        }, 3000);

        console.log(error_post_register_admin_business); 
      }
    });
  }

}
