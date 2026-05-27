export interface BannerModel
{
    events: ModelEventsBanner[];
    packs: ModelPacksBanner[];
    promotions: ModelPromotionsBanner[];
}

export interface ModelEventsBanner
{
    id: number;
    label: string;
    title: string;
    description: string;
    image_url: string;
}

export interface ModelPacksBanner
{
    id: number;
    label: string;
    title: string;
    description: string;
    image_url: string;
}

export interface ModelPromotionsBanner
{
    id: number;
    label: string;
    title: string;
    description: string;
    image_url: string;
}