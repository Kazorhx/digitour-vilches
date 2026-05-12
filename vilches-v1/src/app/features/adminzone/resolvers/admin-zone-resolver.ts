import { ResolveFn } from "@angular/router";
import { Inject, inject } from "@angular/core";
import { Auth } from "../../../core/services/auth";

export const Perfil_Admin_Zone: ResolveFn<any> = () =>
{
    const user = inject(Auth).loadUser();
    
    return inject(Auth).getUserAutenticated(user.id);
}