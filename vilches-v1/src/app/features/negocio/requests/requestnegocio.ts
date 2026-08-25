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
    text_2: string | null;
    text_3: Text_3NegocioModel | null;
    contact_details: Contact_DetailsNegocioModel;
    social_media: Social_MediaNegocioModel | null;
    header_image_url: string;
    gallery_images : string[];
    slug: string;
}

export interface Text_3NegocioModel {
    geolocation_reference: string;
    opening_hours: string;
    physical_address: string;
}

export interface Contact_DetailsNegocioModel {
    phone: string;
    call_phone: string;
    email: string;
}

export interface Social_MediaNegocioModel {
    instagram: string;
    facebook: string;
}

export interface RequestNegocioPacks {
    title: string;
    text_1: string;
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
    text_1: string;
    main_image_url: string;
    event_datetime: Date;
}