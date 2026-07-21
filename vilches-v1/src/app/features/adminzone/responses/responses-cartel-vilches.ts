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

// RESPONSES PRESENTATION VILCHES....
export interface ResponsesPresentation
{
    title: string;
    description: string;
    url_address: string;
}