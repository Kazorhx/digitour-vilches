export interface DetalleEventoModel
{
    id: number;
    business_id: number;
    title: string;
    header: string;
    text_1: string;
    text_2: string;
    // DIRECCIÓN CAPACITY....
    main_image_url: string;
    event_datetime: string;
    reward_points: number;
    capacity: number;
    organizers: DetalleEventoOrganizersModel[];
}

export interface DetalleEventoOrganizersModel
{
    business_id: number;
    business_name: string;
    category_id: number;
    category_name: string;
    header_image_url: string;
}

export interface InscripcionesEventosTuristaModel
{
    id: number;
    business_id: number;
    title: string;
    description: string;
}