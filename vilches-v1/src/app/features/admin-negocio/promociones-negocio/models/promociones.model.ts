export interface PromocionModel {
    id: number;
    titulo: string;
    encabezado: string;
    texto1: string;
    texto2?: string;
    texto3?: string;
    slug: string;
    imagenPrincipalUrl?: string;
    available_promotions?: number;
    promotion_type?: 'discount' | 'gift';
    service_price?: number;
    discount_percentage?: number;
    discount_amount?: number;
    required_points?: number;
    highlight_text?: string;
    is_unlimited?: boolean;
    can_modify_pricing?: boolean;
    cash_amount_to_pay?: number;
}
