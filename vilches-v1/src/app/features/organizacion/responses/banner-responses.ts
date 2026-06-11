export interface ResponsesBanner
{
    events: ResponsesEventsBanner[];
    packs: ResponsesPacksBanner[];
    promotions: ResponsesPromotionsBanner[];
}

export interface ResponsesEventsBanner
{
    id: number;
    business_id: number;
    type: string;
    label: string;
    title: string;
    description: string;
    image_url: string;
}

export interface ResponsesPacksBanner
{
    id: number;
    business_id: number;
    type: string;
    label: string;
    title: string;
    description: string;
    image_url: string;
}

export interface ResponsesPromotionsBanner
{
    id: number;
    type: string;
    label: string;
    title: string;
    description: string;
    image_url: string;
}