export interface NegocioEventos {
    id: number;
    business_id: number;
    title: string;
    text_1: string;
    main_image_url: string;
    event_datetime: Date;
    reward_points: number;
    capacity: number;
    is_unlimited_capacity: boolean;
}