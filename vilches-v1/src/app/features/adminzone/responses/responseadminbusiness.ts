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
    role_id: number;
    phone: string;
    email: string;
    password: string;
    created_at: string;
    updated_at: string;
}

export interface ResponsesCartelVilches
{
    id: number;
    region_id: number;
    color_titulo: string;
    eslogan: string;
    atractivos: string;
    created_at: string;
    updated_at: string;
    region: ResponsesRegiones;
}

export interface ResponsesRegiones
{
    id: number;
    nombre: string;
    created_at: string;
    updated_at: string;
}

// export interface AdminBusinessResponseBase<T>
// {
//     success: boolean;
//     code: number;
//     status: string;
//     message: string;
//     data: T;
// }