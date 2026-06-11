export interface DetallePacksResponses
{
    id: number;
    business_id: number;
    title: string;
    header: string;
    text_1: string;
    text_2: string;
    text_3: string;
    slug: string;
    main_image_url: string;
    organizers: DetallePacksOrganizersResponses[];
    softdeleted: boolean;
}

export interface DetallePacksOrganizersResponses
{
    business_id: number;
    role: string;
    role_label: string;
    business_name: string;
    category_id: number;
    category_name: string;
    header_image_url: string;
}