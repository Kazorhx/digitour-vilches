import { AdminAutenticated } from "../models/auth.model";
import { ResponseAdminAutenticated } from "../responses/auth-responses";

export class AuthMappers
{
    static FromResponseToModelAuthAdmin(get_auth_admin: ResponseAdminAutenticated): AdminAutenticated
    {
        return {
            user_type: get_auth_admin.user_type,
            user: get_auth_admin.user,
        };
    }
}