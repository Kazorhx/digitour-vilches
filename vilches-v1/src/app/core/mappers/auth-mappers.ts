import { AdminAutenticated, ForgotPassword } from "../models/auth.model";
import { ResponseAdminAutenticated } from "../responses/auth-responses";
import { RequestsForgotPassword } from "../requests/auth-requests";

export class AuthMappers
{
    static FromResponseToModelAuthAdmin(get_auth_admin: ResponseAdminAutenticated): AdminAutenticated
    {
        return {
            user_type: get_auth_admin.user_type,
            user: get_auth_admin.user,
        };
    }

    static FromModelToRequestsForgotPassword(model_forgot_password: ForgotPassword): RequestsForgotPassword
    {
        return { email: model_forgot_password.email };
    }
}