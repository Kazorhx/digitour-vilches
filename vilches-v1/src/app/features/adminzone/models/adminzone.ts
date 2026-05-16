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
    business_status: string;
}

export interface RowsDetails
{
    id: number;
    name: string;
    phone: string;
    email: string;
    // business_id: number;
    status_id: number;
    business: RowsBusinessDetails;
}

export interface RowsBusinessDetails
{
    status_id: number;
    status_name: string;
}

export interface Statuses
{
    id: number;
    name: string;
}