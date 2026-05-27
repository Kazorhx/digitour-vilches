export interface ResponsePromocionesList {
    id: number;
    title: string;
    header: string;
    text_1: string;
    text_2: string | null;
    text_3: string | null;
    slug: string;
    main_image: string | null;
    main_image_url?: string | null;
}

export interface ResponsePromocionDetail {
    id: number;
    title: string;
    header: string;
    text_1: string;
    text_2: string | null;
    text_3: string | null;
    slug: string;
    main_image: string | null;
    main_image_url?: string | null;
}
