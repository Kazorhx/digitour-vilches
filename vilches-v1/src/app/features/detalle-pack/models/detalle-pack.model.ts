export interface DetallePacksModel
{
    id: number;
    business_id: number;
    title: string;
    header: string;
    text_1: string;
    text_2: string;
    main_image_url: string;
    organizers: DetallePacksOrganizersModel[];
}

export interface DetallePacksOrganizersModel
{
    business_id: number;
    business_name: string;
    category_id: number;
    category_name: string;
    header_image_url: string;
}