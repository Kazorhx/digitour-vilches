import { OrganizacionDisplayModel } from '../models/organizacion.model';
import { ResponseOrganizationDisplay } from '../responses/organizacion.response';
import { RequestOrganizationDisplay } from '../requests/organizacion.request';

export class OrganizacionMapper {

    static FromDisplayResponseToModel(response: ResponseOrganizationDisplay): OrganizacionDisplayModel {
        return {
            colorTitulo: response.name_color,
            eslogan: response.slogan || undefined,
            atractivos: response.main_activities || undefined
        };
    }

    static FromModelToDisplayRequest(model: Partial<OrganizacionDisplayModel>): Partial<RequestOrganizationDisplay> {
        return {
            name_color: model.colorTitulo,
            slogan: model.eslogan || null,
            main_activities: model.atractivos || null
        };
    }
}
