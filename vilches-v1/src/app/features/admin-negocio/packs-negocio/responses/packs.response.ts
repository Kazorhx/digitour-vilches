export interface ResponsePacksList {
    id: number;
    title: string;
    header: string;
    text_1?: string;
    text_2?: string | null;
    text_3?: string | null;
    slug?: string;
    main_image_url?: string | null;
    main_image?: string | null;
}

export interface ResponsePackDetail {
    id: number;
    title: string;
    header: string;
    text_1?: string;
    text_2?: string | null;
    text_3?: string | null;
    slug?: string;
    main_image_url?: string | null;
    main_image?: string | null;
}
