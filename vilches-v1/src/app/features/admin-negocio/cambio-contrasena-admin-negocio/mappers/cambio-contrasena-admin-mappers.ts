import { CambioContrasenaAdmin } from "../models/cambio-contrasena-admin.model";
import { ResponseCambioContrasenaAdmin } from "../responses/responsecambiocontrasenaadmin";

export class CambioContrasenaAdminMappers {
    static ToResponse(model_cambio_contrasena: CambioContrasenaAdmin): ResponseCambioContrasenaAdmin {
        return {
            token: model_cambio_contrasena.token,
            password: model_cambio_contrasena.password,
        };
    }

    static ToRequest(token_url: string, contrasena_admin_nueva: string): CambioContrasenaAdmin {
        return {
            token: token_url,
            password: contrasena_admin_nueva,
        };
    }
}