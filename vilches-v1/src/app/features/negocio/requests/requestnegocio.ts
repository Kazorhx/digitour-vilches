export interface RequestNegocio {
    organization: string;
    category: string;
    status: boolean;
    profile: ProfileNegocioRequest;
}

export interface ProfileNegocioRequest {
    title: string;
    header: string;
    text_1: string;
    text_2: string;
    text_3: string;
    contact_details: string;
    social_media: string;
    slug: string;
}

export interface RequestNegocioPacks {
    title: string;
    header: string;
    main_image_url: string;
}

export interface RequestNegocioServicios {
    title: string;
    description: string;
    main_image_url: string;
}

export interface RequestNegocioPromociones {
    title: string;
    description: string;
    highlight_text: string;
    discount_percentage: number;
    required_points: number;
    available_promotions: number;
    is_unlimited: boolean;
    main_image_urls: string;
}

export interface RequestNegocioEventos {
    title: string;
    header: string;
    main_image_url: string;
    event_datetime: Date;
}