export interface NegocioModel {
    id: number;
    organization: string;
    category: string | null;
    status: boolean;
    profile: ProfileNegocioModel;
}

export interface ProfileNegocioModel {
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