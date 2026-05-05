export interface RequestAdminZone
{
    // name: string;
    // role_id: number;
    // phone: string;
    email: string;
    password: string;
}

export interface RequestPerfilAdminZona
{
    name: string;
    email: string;
    phone: string;
}

export interface RequestsCartelVilches
{
    display_config: RequestsDisplayConfig;
}

export interface RequestsDisplayConfig
{
    name_color: string;
    slogan: string;
    main_activities: string;
}