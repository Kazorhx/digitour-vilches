export interface ResponseServiciosList {
    id: number;
    title: string;
    description: string;
    main_image_url: string | null;
    main_image?: string | null;
}

export interface ResponseServicioDetail {
    id: number;
    title: string;
    description: string;
    main_image: string | null;
}
