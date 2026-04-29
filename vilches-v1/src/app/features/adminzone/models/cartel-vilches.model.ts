export interface CartelVilchesModel
{
    region_id: number;
    color_titulo: string;
    eslogan: string;
    atractivos: string;
    region: Regiones;
}

export interface Regiones
{
    id: number;
    nombre: string;
}