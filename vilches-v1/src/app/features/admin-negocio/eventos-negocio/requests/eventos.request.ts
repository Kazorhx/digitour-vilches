export interface RequestUpdateEvento {
    title: string;
    header: string;
    text_1: string;
    text_2: string | null;
    text_3: string | null;
    slug: string;
    event_datetime: string;
    reward_points: number;
    capacity?: number | null;
    collaborator_business_id?: number | null;
}
