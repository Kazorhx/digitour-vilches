export interface ResponseAdminBusiness
{
    columns: ResponseColumns[];
    rows: ResponseRows[];
}

export interface ResponseColumns
{
    key: string;
    label: string;
}

export interface ResponseRows
{
    id: number;
    name: string;
    role_id: number;
    phone: string;
    email: string;
    password: string;
    created_at: string;
    updated_at: string;
}

// RESPONSES DISPLAY ORGANIZACIÓN CARTEL VICLHES....
export interface ResponsesCartelVilches
{
    id: number;
    name: string;
    region: ResponsesRegiones;
    display_config: ResponsesDisplayConfig;
}

export interface ResponsesRegiones
{
    id: number;
    name: string;
}

export interface ResponsesDisplayConfig
{
    name_color: string;
    slogan: string;
    main_activities: string;
}