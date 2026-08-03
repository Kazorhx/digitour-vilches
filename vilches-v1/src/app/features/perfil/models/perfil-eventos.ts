export interface PerfilEventos{
    id: number;
    business_id: number;
    title: string;
    description: string;
    main_image_url: string;
    event_datetime: Date;
    reward_points: number;
    capacity: number;
    is_unlimited_capacity: boolean;
}