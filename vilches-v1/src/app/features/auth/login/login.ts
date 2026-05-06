import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../../core/services/auth';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';

declare var bootstrap: any;

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  constructor(){}

  private Router_Process_Login = inject(Router); 
  private Auth_Login = inject(Auth); 
  private Form_Builder = inject(FormBuilder);
  
  change_modal = false;
  login_admin = false;
  login_phone = false;
  forgot_password: boolean = false;
  // registry_phone = false;
  
  response_code!: number;
  
  error_login = '';

  Form_Login = this.Form_Builder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    nickname: ['', [Validators.required]],
    phone: ['', [Validators.required]],
    password: ['', [Validators.required]]
  });

  ProcessLoginAdmin(): void
  {
    const body = this.Form_Login.getRawValue();
    
    this.Auth_Login.loginAdmin(body).subscribe({
      next: (login_response) => {
        if (login_response.success && login_response.data?.user.role_id === 1)
        {
          this.error_login = '';

          this.Auth_Login.sessionToken(login_response);

          // Name Administrador Logueado
          this.Auth_Login.setUser(login_response.data?.user);
          this.Auth_Login.setUserType(login_response.data?.user_type);
          
          console.log(login_response);

          const modalElement = document.getElementById('exampleModalScrollable');
          if (modalElement) {
            const modalInstance = bootstrap.Modal.getInstance(modalElement)
            || new bootstrap.Modal(modalElement);
            modalInstance.hide();
          }

          document.body.classList.remove('modal-open');
          const backdrops = document.getElementsByClassName('modal-backdrop');
          while (backdrops.length > 0) {
            backdrops[0].remove();
          }
          this.Router_Process_Login.navigate(['admin-zona/home']);
          // console.log(login_response.data);
        }
        else if (login_response.success && login_response.data?.user.role_id === 2)
        {
          this.error_login = '';

          this.Auth_Login.sessionToken(login_response);
          // Name Administrador Logueado
          this.Auth_Login.setUser(login_response.data?.user);
          this.Auth_Login.setUserType(login_response.data?.user_type);
          
          // console.log(login_response);

          const modalElement = document.getElementById('exampleModalScrollable');
          if (modalElement) {
            const modalInstance = bootstrap.Modal.getInstance(modalElement)
            || new bootstrap.Modal(modalElement);
            modalInstance.hide();
          }

          document.body.classList.remove('modal-open');
          const backdrops = document.getElementsByClassName('modal-backdrop');
          while (backdrops.length > 0) {
            backdrops[0].remove();
          }
          this.Router_Process_Login.navigate(['admin-negocio/panel-control']);
          // console.log(login_response.data);
        }
        else
        {
          this.response_code = login_response.code;
          this.error_login = login_response.message;
          console.log(login_response.data);
        }
      },
      error: (err_login) => {
        this.error_login = 'Error Interno del Servidor';
        console.log(err_login);
      }
    });
  }

  ProcessLoginTourists(): void
  {
    const body = this.Form_Login.getRawValue();
    
    this.Auth_Login.loginTourists(body).subscribe({
      next: (login_response) => {
        if (login_response.success && login_response.data?.user_type === 'tourist')
        {
          this.error_login = '';

          this.Auth_Login.sessionTokenTourist(login_response);

          this.Auth_Login.setTourist(login_response.data?.user);
          
          console.log(login_response);

          const modalElement = document.getElementById('exampleModalScrollable');
          if (modalElement) {
            const modalInstance = bootstrap.Modal.getInstance(modalElement)
            || new bootstrap.Modal(modalElement);
            modalInstance.hide();
          }

          document.body.classList.remove('modal-open');
          const backdrops = document.getElementsByClassName('modal-backdrop');
          while (backdrops.length > 0) {
            backdrops[0].remove();
          }
          // this.Router_Process_Login.navigate(['organizacion']);
          // console.log(login_response.data);
        }
        else
        {
          this.response_code = login_response.code;
          this.error_login = login_response.message;
          console.log(login_response);
        }
      },
      error: (err_login) => {
        this.error_login = 'Error Interno del Servidor';
        console.log(err_login);
      }
    });
  }

  ChangeToAdmin(): void
  {
    this.login_admin = true;
  }

  ChangeToRegistry(): void
  {
    this.change_modal = true;
  }

  ChangeToLogin(): void
  {
    this.login_admin = false;
    
    if (this.change_modal === true)
    {
      this.change_modal = false;
    }
  }
  
  ChangeToLoginPhone(): void
  {
    if (this.login_phone === false)
    {
      this.login_phone = true;
    }
    else
    {
      this.login_phone = false;
    }
  }
  
  ChangeForgotPassword(): void
  {
    if (this.forgot_password === false)
    {
      this.forgot_password = true;
    }
    else
    {
      this.forgot_password = false;
    }
  }
  
  // ChangeToRegistryPhone(): void
  // {
  //   if (this.registry_phone === false)
  //   {
  //     this.registry_phone = true;
  //   }
  //   else
  //   {
  //     this.registry_phone = false;
  //   }
  // }
}
