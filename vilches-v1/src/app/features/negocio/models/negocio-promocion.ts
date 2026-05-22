export interface NegocioPromocion {
    id: number;
    title: string;
    description: string;
    highlight_text: string;
    discount_percentage: number;
    required_points: number;
    available_promotions: number;
    is_unlimited: boolean;
    main_image_urls: string;
}