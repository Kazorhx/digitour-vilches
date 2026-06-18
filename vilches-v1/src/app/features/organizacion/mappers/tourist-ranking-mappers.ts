import { TouristRankingResponses } from "../responses/tourist-ranking-responses";
import { SearchTouristRankingResponses } from "../responses/tourist-ranking-responses";
import { SearchTouristRankingRequests } from "../requests/tourist-ranking-requests";
import { TouristRankingModel } from "../models/tourist-ranking.model";
import { SearchTouristRankingModel } from "../models/tourist-ranking.model";

export class TouristRakingMappers
{
    static FromResponseToModelTouristRaking(tourist_ranking_response: TouristRankingResponses): TouristRankingModel
    {
        return {
            rank_label: tourist_ranking_response.rank_label,
            tourists: tourist_ranking_response.tourists,
        };
    }

    static FromResponseToModelTouristRakingList(tourist_ranking_response: TouristRankingResponses[]): TouristRankingModel[]
    {
        return tourist_ranking_response.map(this.FromResponseToModelTouristRaking);
    }

    static FromResponseToModelTouristRankingDetails(search_tourist_ranking: SearchTouristRankingResponses): SearchTouristRankingModel
    {
        return {
            position: search_tourist_ranking.position,
            tourist_nickname: search_tourist_ranking.tourist_nickname,
            ranking_points: search_tourist_ranking.ranking_points,
            rank_label: search_tourist_ranking.rank_label,
        };
    }

    // SOLICITUD DETAILS TOURIST RANKING....
    static FromModelToRequestTouristRankingDetails(model_search_tourist_ranking: SearchTouristRankingModel): SearchTouristRankingRequests
    {
        return {
            tourist_nickname: model_search_tourist_ranking.tourist_nickname,
        };
    }
}