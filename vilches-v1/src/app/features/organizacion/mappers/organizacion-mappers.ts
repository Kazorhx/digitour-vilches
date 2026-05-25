import { PublicBusinessProfile } from "../models/organizacion.model";
import { ResponsesPublicBusinessProfile } from "../responses/organizacion-responses";

export class PublicBusinessProfileMappers
{
    static FromResponsesToModelPublicBusinessProfile(responses_public_business_profile: ResponsesPublicBusinessProfile): PublicBusinessProfile
    {
        return {
            id: responses_public_business_profile.id,
            business_name: responses_public_business_profile.business_name,
            description: responses_public_business_profile.description,
            category_id: responses_public_business_profile.category_id,
            category_name: responses_public_business_profile.category_name,
            main_image_url: responses_public_business_profile.main_image_url,
        };
    }

    static FromResponsesToModelPublicBusinessProfileIndex(responses_public_business_profile_index: ResponsesPublicBusinessProfile[]): PublicBusinessProfile[]
    {
        return responses_public_business_profile_index.map(this.FromResponsesToModelPublicBusinessProfile);
    }
}