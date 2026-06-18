export interface TouristRankingResponses
{
    rank: string;
    rank_label: string;
    tourists: TouristsResponses[];
}

export interface TouristsResponses
{
    position: string;
    tourist_nickname: string;
    ranking_points: number;
}

export interface SearchTouristRankingResponses
{
    position: string;
    tourist_nickname: string;
    ranking_points: number;
    rank: string;
    rank_label: string;
}