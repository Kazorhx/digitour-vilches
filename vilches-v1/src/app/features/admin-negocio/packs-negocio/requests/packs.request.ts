export interface RequestUpdatePack {
    title: string;
    header: string | null;
    text_1: string;
    text_2: string | null;
    text_3: string | null;
    slug: string;
    collaborator_business_id?: number | null;
}
