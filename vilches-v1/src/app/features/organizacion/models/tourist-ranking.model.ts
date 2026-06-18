export interface TouristRankingModel
{
    rank_label: string;
    tourists: TouristsModel[];
}

export interface TouristsModel
{
    position: string;
    tourist_nickname: string;
    ranking_points: number;
}

export interface SearchTouristRankingModel
{
    position: string;
    tourist_nickname: string;
    ranking_points: number;
    rank_label: string;
}
