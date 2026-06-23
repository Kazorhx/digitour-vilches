export interface NegocioPromocion {
    id: number;
    promotion_type: string;
    title: string;
    description: string;
    highlight_text: string;
    discount_percentage: number;
    required_points: number;
    available_promotions: number;
    is_unlimited: boolean;
    main_image_url: string;
}