export interface ResponseEventosList {
    id: number;
    title: string;
    header: string;
    text_1: string;
    text_2: string | null;
    text_3: string | null;
    slug: string;
    event_datetime: string;
    main_image: string | null;
}

export interface ResponseEventoDetail {
    id: number;
    title: string;
    header: string;
    text_1: string;
    text_2: string | null;
    text_3: string | null;
    slug: string;
    event_datetime: string;
    main_image: string | null;
}
