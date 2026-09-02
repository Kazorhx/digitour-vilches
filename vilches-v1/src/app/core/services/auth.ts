import { Injectable, inject } from '@angular/core';
import { Router, NavigationStart } from '@angular/router';
import { Api } from './api';
import { Observable } from 'rxjs';
import { APIAuthResponseBase, APIAuthTouristResponseBase, AdminAutenticated, AuthAdmin, AuthUser, ForgotPassword } from '../models/auth.model';
import { Signal, signal } from '@angular/core';
import { ResponsesBase } from '../responses/responses-base';
import { ResponseAdminAutenticated, RegisterTouristResponseBase, AuthAdminResponse, APIAuthAdminResponseBase } from '../responses/auth-responses';
import { AuthMappers } from '../mappers/auth-mappers';
import { AuthLoginRequest, RequestRegisterTourist } from '../requests/auth-requests';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  
  private api = inject(Api);
  private router = inject(Router);

  constructor() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        const redirectUrl = sessionStorage.getItem('redirectAfterLogin');
        if (redirectUrl && (event.url.includes('admin-negocio/panel-control') || event.url.includes('admin-zona/home'))) {
          const user = this.getUser()();
          const token = this.getToken();
          const isAdmin = !!(token && user && (user.role_id === 1 || user.role_id === 2));
          if (isAdmin) {
            sessionStorage.removeItem('redirectAfterLogin');
            this.router.navigateByUrl(redirectUrl);
          }
        }
      }
    });
  }

  private Base_Autenticated = '/me/user';
  private Base_Register = '/register-tourist';
  private Base_Logout = '/logout';
  private Base_Forgot_Password = '/forgot-password';

  // Para el nombre del administrador logueado....
  private user = signal<any>(this.loadUser());
  private user_signal = signal<AuthUser | null>(this.loadUserAuth());
  private user_type = signal<string | null>(null);
  private tourist = signal<any>(this.loadTourist());
  private tourist_signal = signal<any>(this.loadTourist());

  loadUserType()
  {
    const user_type = localStorage.getItem('user_type');
    return user_type ? JSON.parse(user_type) : null;
  }

  getUserType(): string | null
  {
    return this.user_type();
  }

  setUserType(user_type: string)
  {
    localStorage.setItem('user_type', JSON.stringify(user_type));
    this.user_type.set(user_type);
  }

  loadUser()
  {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  loadUserAuth(): AuthUser | null
  {
    const user = localStorage.getItem('user');

    if (!user)
    {
      return null;
    }

    return JSON.parse(user);
  }
  
  getUser()
  {
    return this.user;
  }

  getUserAuthSignal(): Signal<AuthUser | null>
  {
    return this.user_signal;
  }
  
  setUser(user: any)
  {
    localStorage.setItem('user', JSON.stringify(user));
    this.user.set(user);
  }
  
  setUserAuth(user_auth: AuthUser)
  {
    localStorage.setItem('user', JSON.stringify(user_auth));
    this.user_signal.set(user_auth);
  }

  clearUser() {
    // localStorage.removeItem('user');
    // localStorage.removeItem('token');
    // localStorage.removeItem('user_type');
    this.user.set(null);
    this.user_signal.set(null);
    localStorage.clear();
  }
  
  // Para el nombre del turista logueado....
  loadTourist()
  {
    const tourist = localStorage.getItem('tourist');
    return tourist ? JSON.parse(tourist) : null;
  }

  getTourist() 
  {
    return this.tourist;
  }
  
  setTourist(tourist: any)
  {
    localStorage.setItem('tourist', JSON.stringify(tourist));
    this.tourist.set(tourist);
  }

  clearTourist() {
    // localStorage.removeItem('tourist');
    // localStorage.removeItem('token');
    // localStorage.removeItem('user_type');
    this.tourist.set(null);
    localStorage.clear();
  }

  getToken(): string | null // MÉTODO GET TOKEN PARA EL INTERCEPTOR Y GUARD....
  {
    return localStorage.getItem('token');
  }

  sessionToken(auth_response: APIAuthResponseBase<AuthAdmin>)
  {
    localStorage.setItem('token', auth_response!.data!.token);
  }

  sessionTokenTourist(auth_response: APIAuthTouristResponseBase)
  {
    const data_token_tourist = auth_response.data;

    localStorage.setItem('token', data_token_tourist!.token);
  }

  // OBTENER USUARIO ADMINISTRADOR AUTENTICADO....
  getUserAutenticated(id: number): Observable<ResponsesBase<AdminAutenticated>>
  {
    return this.api.get<ResponsesBase<ResponseAdminAutenticated>>(`${this.Base_Autenticated}/${id}`)
    .pipe(
      map(get_admin_autenticated => ({
          ...get_admin_autenticated, data: AuthMappers.FromResponseToModelAuthAdmin(get_admin_autenticated.data)
        })
      )
    );
  }

  loginAdmin(data: AuthLoginRequest): Observable<APIAuthResponseBase<AuthAdmin>>
  {
    return this.api.post<APIAuthAdminResponseBase<AuthAdminResponse>>('/login-admin', data)
    .pipe(
      map(admin_auth_login => ({
          ...admin_auth_login, data: AuthMappers.FromResponseToModelAuthAdminLogin(admin_auth_login.data)
        })
      )
    ); // URI FALSA: users/authenticated
  }

  loginTourists(data: AuthLoginRequest): Observable<APIAuthTouristResponseBase>
  {
    return this.api.post<APIAuthTouristResponseBase>('/login-tourist', data); // URI FALSA: users/authenticated
  }

  logout(data: string | null): Observable<ResponsesBase<null>>
  {
    return this.api.post<ResponsesBase<null>>(`${this.Base_Logout}`, data);
  }
  
  registerTourists(data: RequestRegisterTourist): Observable<RegisterTouristResponseBase>
  {
    return this.api.post<RegisterTouristResponseBase>(`${this.Base_Register}`, data);
  }
  
  forgotPasswordUser(model_forgot_password_user: ForgotPassword): Observable<ResponsesBase<null>>
  {
    const request_forgot_password_user = AuthMappers.FromModelToRequestsForgotPassword(model_forgot_password_user);

    return this.api.post<ResponsesBase<null>>(`/users${this.Base_Forgot_Password}`, request_forgot_password_user);
  }

  forgotPasswordTourist(model_forgot_password_tourist: ForgotPassword): Observable<ResponsesBase<null>>
  {
    const request_forgot_password_tourist = AuthMappers.FromModelToRequestsForgotPassword(model_forgot_password_tourist);

    return this.api.post<ResponsesBase<null>>(`/tourists${this.Base_Forgot_Password}`, request_forgot_password_tourist);
  }
}
