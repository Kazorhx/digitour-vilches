import { CartelVilchesModel, DisplayConfig, Presentation } from "../models/cartel-vilches.model";
import { ResponsesCartelVilches, ResponsesPresentation } from "../responses/responses-cartel-vilches";
import { RequestsCartelVilches, RequestsDisplayConfig, RequestsPresentation } from "../requests/requests-cartel-vilches";

export class CartelVilchesMappers
{
    // MAPPERS ORGANIZATION DISPLAY VILCHES....
    static FromResponseToModelCartelVilches(response_cartel_vilches: ResponsesCartelVilches): CartelVilchesModel
    {
        return {
            display_config: response_cartel_vilches.display_config,
        };
    }

    // SOLICITUDES....
    static FromModelToRequestCartelVilches(model_cartel_vilches: Partial<CartelVilchesModel>): Partial<RequestsDisplayConfig>
    {
        return {
            name_color: model_cartel_vilches.display_config?.name_color,
            slogan: model_cartel_vilches.display_config?.slogan,
            main_activities: model_cartel_vilches.display_config?.main_activities,
        };
    }

    // MAPPERS PRESENTATION VILCHES....
    static FromResponseToModelPresentation(response_presentation: ResponsesPresentation): Presentation
    {
        return {
            title: response_presentation.title,
            description: response_presentation.description,
            url_address: response_presentation.url_address,
        };
    }

    static FromModelToRequestPresentation(model_presentation: Partial<Presentation>): Partial<RequestsPresentation>
    {
        return {
            title: model_presentation?.title,
            description: model_presentation?.description,
            url_address: model_presentation?.url_address,
        };
    }
}