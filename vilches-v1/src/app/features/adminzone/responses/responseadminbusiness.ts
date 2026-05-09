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

