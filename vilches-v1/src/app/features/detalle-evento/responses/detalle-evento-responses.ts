export interface DetalleEventoResponses
{
    id: number;
    business_id: number;
    title: string;
    header: string;
    text_1: string;
    text_2: string;
    slug: string;
    main_image_url: string;
    event_datetime: string;
    reward_points: number;
    capacity: number
    organizers: DetalleEventoOrganizersResponses[];
    softdeleted: boolean;
}

export interface DetalleEventoOrganizersResponses
{
    business_id: number;
    role: string;
    role_label: string;
    business_name: string;
    category_id: number;
    category_name: string;
    header_image_url: string;
}

export interface ResponsesInscripcionesEventosTurista
{
    id: number;
    business_id: number;
    title: string;
    description: string;
    event_datetime: string;
    main_image_url: string;
}