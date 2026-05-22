export interface ResponseNegocio {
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
    text_3: string | null;
    contact_details: string;
    social_media: string;
    header_image_url: string;
    gallery_images: string[];
    slug: string;
}