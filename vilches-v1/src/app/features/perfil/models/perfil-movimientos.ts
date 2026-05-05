export interface PerfilMovimientos {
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