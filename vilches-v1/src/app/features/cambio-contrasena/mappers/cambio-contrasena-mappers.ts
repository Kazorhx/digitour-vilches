import { CambioContrasena } from "../models/cambio-contrasena.model";
import { ResponseCambioContrasena } from "../responses/responsecambiocontrasena";

export class CambioContrasenaMappers {
    static ToResponse(model_cambio_contrasena: CambioContrasena): ResponseCambioContrasena {
        return {
            token: model_cambio_contrasena.token,
            password: model_cambio_contrasena.password,
        };
    }

    static ToRequest(token_url: string, contrasena_nueva: string): CambioContrasena {
        return {
            token: token_url,
            password: contrasena_nueva
        };
    }
}