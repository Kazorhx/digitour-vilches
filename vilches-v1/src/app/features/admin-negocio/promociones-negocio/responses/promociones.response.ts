export interface ResponsePromocionesList {
    id: number;
    title: string;
    description: string;
    highlight_text: string | null;
    discount_percentage: number | null;
    required_points: number | null;
    available_promotions: number | null;
    is_unlimited: boolean | number;
    main_image_url?: string | null;
    main_image?: string | null;
}

export interface ResponsePromocionDetail {
    id: number;
    title: string;
    description: string;
    highlight_text: string | null;
    discount_percentage: number | null;
    required_points: number | null;
    available_promotions: number | null;
    is_unlimited: boolean | number;
    main_image_url?: string | null;
    main_image?: string | null;
}
