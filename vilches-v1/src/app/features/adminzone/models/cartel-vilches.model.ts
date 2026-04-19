export interface CartelVilches
{
    id: number;
    region_id: number;
    color_titulo: string;
    eslogan: string;
    atractivos: string;
    created_at: string;
    updated_at: string;
    region: Regiones;
}

export interface Regiones
{
    id: number;
    nombre: string;
    created_at: string;
    updated_at: string;
}