export interface RequestPerfil {
    id: number;
    nickname: string;
    phone: string;
    email: string;
    code: string;
    birth_year: string;
    commune_id: string;
    commune: string;
    gender: string;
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
    header: string;
    main_image_url: string;
    event_datetime: Date;
}