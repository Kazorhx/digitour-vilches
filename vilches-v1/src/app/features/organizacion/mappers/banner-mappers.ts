import { BannerModel } from "../models/banner.model";
import { ResponsesBanner } from "../responses/banner-responses";

export class BannerMappers
{
    static FromResponseToModelBanner(responses_banner: ResponsesBanner): BannerModel
    {
        return {
            events: responses_banner.events,
            packs: responses_banner.packs,
            promotions: responses_banner.promotions,
        };
    }
}