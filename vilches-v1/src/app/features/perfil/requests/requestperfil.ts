export interface RequestPerfil {
    id: number;
    nickname: string;
    phone: string | null;
    email: string;
    code: string;
    birth_year: string | null;
    commune_id: string | null;
    commune: string | null;
    gender: string | null;
    points: string;
}

export interface RequestPerfilMovimientos {
    columns: ColumnaMovimientos[];
    rows: RowMovimientos[];
}

export interface ColumnaMovimientos {
    key: 'source_name' | 'movement_type' | 'created_at' | 'points';
    label: string;
}

export interface RowMovimientos {
    source_name: string;
    movement_type: string;
    created_at: string;
    points: string;
}

export interface RequestPerfilComunas {
    id: number;
    name: string;
}

export interface RequestPerfilEventos {
    id: number;
    title: string;
    description: string;
    main_image_url: string;
    event_datetime: Date;
}

export interface RequestCambioContrasena {
    email: string;
}

export interface RequestCategoriasPerfil {
    tourist_id: number,
    tourist_nickname: string,
    tourist_code: string,
    ranking_points: number,
    rank: string | null,
    rank_label: string | null
}