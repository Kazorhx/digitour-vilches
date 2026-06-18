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
    promotion_type?: 'discount' | 'gift' | null;
    service_price?: number | null;
    discount_amount?: number | null;
    can_modify_pricing?: boolean | number | null;
    cash_amount_to_pay?: number | null;
}

export interface ResponsePromocionDetail extends ResponsePromocionesList {}
