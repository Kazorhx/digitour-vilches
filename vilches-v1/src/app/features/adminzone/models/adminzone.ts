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
    phone: string;
    email: string;
}