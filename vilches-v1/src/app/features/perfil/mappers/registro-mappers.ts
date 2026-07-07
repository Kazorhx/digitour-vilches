import { CancelarRegistracionResponse } from '../responses/responseperfil';

export class EventRegistrationMapper {
  static fromResponse(apiResponse: any): CancelarRegistracionResponse {
    return {
      success: apiResponse?.success ?? true,
      message: apiResponse?.message || 'Inscripción cancelada con éxito',
      code: apiResponse?.code
    };
  }
}