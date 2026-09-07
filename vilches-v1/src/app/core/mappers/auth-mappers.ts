import { AdminAutenticated, ForgotPassword } from "../models/auth.model";
import { AuthAdminResponse, ResponseAdminAutenticated } from "../responses/auth-responses";
import { RequestsForgotPassword } from "../requests/auth-requests";
import { ResponsesAuthUser } from "../responses/auth-responses";
import { AuthUser, AuthAdmin } from "../models/auth.model";

export class AuthMappers
{
    static FromResponseToModelAuthAdmin(get_auth_admin: ResponseAdminAutenticated): AdminAutenticated
    {
        return {
            user_type: get_auth_admin.user_type,
            user: get_auth_admin.user,
        };
    }

    static FromResponseToModelAuthAdminLogin(response_auth_admin_login: AuthAdminResponse): AuthAdmin
    {
        return {
            user_type: response_auth_admin_login.user_type,
            token: response_auth_admin_login.token,
            user: {
                id: response_auth_admin_login.user.id,
                name: response_auth_admin_login.user.name,
                phone: response_auth_admin_login.user.phone,
                email: response_auth_admin_login.user.email,
                role_id: response_auth_admin_login.user.role_id,
                business: {
                    id: response_auth_admin_login.user.business?.id,
                    responsible_user_id: response_auth_admin_login.user.business?.responsible_user_id,
                }
            },
        };
    }

    static FromModelToRequestsForgotPassword(model_forgot_password: ForgotPassword): RequestsForgotPassword
    {
        return { email: model_forgot_password.email };
    }
}