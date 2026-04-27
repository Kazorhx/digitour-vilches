export interface AdminZone
{
    columns: Columns[];
    rows: Rows[];
}

export interface Columns
{
    key: string;
    label: string;
}

export interface Rows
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