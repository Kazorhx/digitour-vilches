export interface ResponseAdminBusiness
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
}

// export interface AdminBusinessResponseBase<T>
// {
//     success: boolean;
//     code: number;
//     status: string;
//     message: string;
//     data: T;
// }