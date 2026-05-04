import { CambioContrasena } from "../models/cambio-contrasena.model";
import { ResponseCambioContrasena } from "../responses/responsecambiocontrasena";

export class CambioContrasenaMappers {
    static ToResponse(model_cambio_contrasena: CambioContrasena): ResponseCambioContrasena {
        return {
            id: model_cambio_contrasena.id,
            token: model_cambio_contrasena.token,
            email: model_cambio_contrasena.email,
            contraseña: model_cambio_contrasena.contraseña,
        };
    }

    static ToRequest(form_data: any, token_url: string, model_cambio_contrasena?: CambioContrasena): CambioContrasena {
        return {
            id: model_cambio_contrasena?.id || 0,
            token: token_url,
            email: model_cambio_contrasena?.email || '',
            contraseña: form_data.contraseña,
        };
    }
}