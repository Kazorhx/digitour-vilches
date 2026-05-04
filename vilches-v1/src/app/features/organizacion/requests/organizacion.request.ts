export interface RequestOrganizationDisplay {
    name_color: string;
    slogan: string | null;
    main_activities: string | null;
}

export interface RequestCreateOrganization {
    name: string;
    commune_id: number;
    responsible_user_id: number;
}
