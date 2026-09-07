import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../../core/services/auth';
import { ReactiveFormsModule, FormGroup ,FormBuilder, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';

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
  
  change_modal_register = false;
  login_admin = false;
  login_phone = false;
  forgot_password_tourist: boolean = false;
  forgot_password_admin: boolean = false;
  // registry_phone = false;
  
  response_code!: number;
  
  error_login = '';
  error_not_found = '';

  Form_Login = this.Form_Builder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    nickname: ['', [Validators.required]],
    phone: ['', [Validators.required]],
    password: ['', [Validators.required]]
  });
  
  onSubmit(): void
  {
    if (this.login_admin === true && this.forgot_password_admin === false)
    {
      this.ProcessLoginAdmin();
    }
    else if (this.login_admin === true && this.forgot_password_admin === true)
    {
      this.forgotPasswordAdmin();
    }
    else if (this.login_admin === false && this.forgot_password_tourist === true)
    {
      this.forgotPasswordTourist();
    }
    else if (this.login_admin === false && this.change_modal_register === false && this.forgot_password_tourist === false)
    {
      this.ProcessLoginTourists();
    }
    else if (this.login_admin === false && this.change_modal_register === true)
    {
      this.ProcessRegisterTourists();
    }
  }

  ProcessLoginAdmin(): void
  {
    const body = this.Form_Login.getRawValue();
    
    this.Auth_Login.loginAdmin(body).subscribe({
      next: (login_response) => {
        if (login_response.success && login_response.data?.user.role_id === 1)
        {
          this.error_login = '';

          this.Auth_Login.sessionToken(login_response.data.token);

          // Name Administrador Logueado
          this.Auth_Login.setUserAuth(login_response.data?.user);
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

          this.ResetForm();

          this.Router_Process_Login.navigate(['vilches/admin-zona/home']);
          // console.log(login_response.data);
        }
        else if (login_response.success && login_response.data?.user.role_id === 2)
        {
          this.error_login = '';

          this.Auth_Login.sessionToken(login_response.data.token);
          // Name Administrador Logueado
          // this.Auth_Login.setUserAuth(login_response.data?.user);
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
          this.Router_Process_Login.navigate(['vilches/admin-negocio/panel-control']);
          // console.log(login_response.data);

          this.ResetForm();
        }
        else
        {
          this.response_code = login_response.code;
          this.error_login = login_response.message;
          console.log(login_response.data);
        }
      },
      error: (err_login: HttpErrorResponse) => {
        this.error_login = err_login.error?.message || 'Error Interno del Servidor';
        // console.log(err_login);
        setTimeout(() => {
          this.error_login = '';
        }, 3000);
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

          this.ResetForm();
        }
        else
        {
          this.response_code = login_response.code;
          this.error_login = login_response.message;
          console.log(login_response);
        }
      },
      error: (err_login: HttpErrorResponse) => {
        this.error_login = err_login.error?.message || 'Error Interno del Servidor';
        // console.log(err_login);
        setTimeout(() => {
          this.error_login = '';
        }, 3000);
      }
    });
  }
  
  ProcessRegisterTourists(): void
  {
    this.Auth_Login.registerTourists(this.Form_Login.getRawValue()).subscribe({
      next: (get_register_tourist) => {
        if (get_register_tourist.success === true && get_register_tourist.data?.user_type === 'tourist')
        {
          this.Auth_Login.sessionTokenTourist(get_register_tourist);

          this.Auth_Login.setTourist(get_register_tourist.data?.user);
          this.Auth_Login.setUserType(get_register_tourist.data?.user_type);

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
          
          console.log(get_register_tourist);
        }
        else
        {
          console.log(get_register_tourist);
        }
      },
      error: (error_register_tourist) => {
        // console.log(error_register_tourist);
        this.error_login = error_register_tourist.error?.message;
        setTimeout(() => {
          this.error_login = '';
        }, 3000);
      }
    });
  }

  forgotPasswordAdmin(): void
  {
    this.Auth_Login.forgotPasswordUser(this.Form_Login.getRawValue()).subscribe({
      next: (post_forgot_password) => {
        if (post_forgot_password.success === true)
        {
          console.log(post_forgot_password);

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
        }
        else
        {
          console.log(post_forgot_password);
          console.log(post_forgot_password.message);
          
          this.error_not_found = post_forgot_password.message;
          
          setTimeout(() => {
            this.error_not_found = '';
          }, 3000);
          
        }
      },
      error: (error_post_forgot_password) => {
        this.error_not_found = error_post_forgot_password.error?.message;
          
        setTimeout(() => {
          this.error_not_found = '';
        }, 3000);
        // console.log(error_post_forgot_password); 
      }
    });
  }

  forgotPasswordTourist(): void
  {
    this.Auth_Login.forgotPasswordTourist(this.Form_Login.getRawValue()).subscribe({
      next: (post_forgot_password) => {
        if (post_forgot_password.success === true)
        {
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
          
          console.log(post_forgot_password);
        }
        else
        {
          console.log(post_forgot_password);

          this.error_not_found = post_forgot_password.message;
          
          setTimeout(() => {
            this.error_not_found = '';
          }, 3000);
        }
      },
      error: (error_post_forgot_password) => {
        this.error_not_found = error_post_forgot_password.error?.message;
        setTimeout(() => {
          this.error_not_found = '';
        }, 3000);
        // console.log(error_post_forgot_password);
      }
    });
  }

  ChangeToAdmin(): void
  {
    this.login_admin = true;

    this.Form_Login.reset();
  }

  ChangeToRegistry(): void
  {
    this.change_modal_register = true;
  }

  ChangeToLogin(): void
  {
    this.login_admin = false;

    this.Form_Login.reset();
    
    if (this.change_modal_register === true)
    {
      this.change_modal_register = false;
    }
  }
  
  ChangeToLoginPhone(): void
  {
    if (this.login_phone === false)
    {
      this.Form_Login.reset();
      this.login_phone = true;
    }
    else
    {
      this.Form_Login.reset();
      this.login_phone = false;
    }
  }
  
  ChangeForgotPasswordUser(): void
  {
    if (this.forgot_password_admin === false)
    {
      this.forgot_password_admin = true;
    }
    else
    {
      this.forgot_password_admin = false;
    }
  }

  ChangeForgotPasswordTourist(): void
  {
    if (this.forgot_password_tourist === false)
    {
      this.forgot_password_tourist = true;
    }
    else
    {
      this.forgot_password_tourist = false;
    }
  }

  ResetForm(): void
  {
    this.Form_Login.reset();
  }
}
