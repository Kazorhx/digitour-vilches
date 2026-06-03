export interface RequestSocios {
    id: number;
    business_name: string;
    description: string;
    category_id: number;
    category_name: string;
    main_image_url: string;
}

export interface RequestSociosCategorias {
    id: number;
    name: string;
}