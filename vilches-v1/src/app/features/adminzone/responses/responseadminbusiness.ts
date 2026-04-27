export interface ResponseAdminBusiness
{
    columns: ResponseColumns[];
    rows: ResponseRows[];
}

export interface ResponseColumns
{
    key: string;
    label: string;
}

export interface ResponseRows
{
    id: number;
    name: string;
    phone: string;
    email: string;
}

export interface ResponsesCartelVilches
{
    region_id: number;
    color_titulo: string;
    eslogan: string;
    atractivos: string;
    region: ResponsesRegiones;
}

export interface ResponsesRegiones
{
    id: number;
    nombre: string;
}

// export interface AdminBusinessResponseBase<T>
// {
//     success: boolean;
//     code: number;
//     status: string;
//     message: string;
//     data: T;
// }