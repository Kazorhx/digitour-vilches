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
    business_status: string;
    password: string;
    created_at: string;
    updated_at: string;
}

export interface ResponseRowsDetails
{
    id: number;
    role_id: number;
    business_id: number;
    status_id: number;
    name: string;
    phone: string;
    email: string;
    business: ResponseRowsBusinessDetails;
}

export interface ResponseRowsBusinessDetails
{
    id: number;
    status_id: number;
    status_name: string;
}

export interface ResponsesRegisterAdminBusiness
{
    user: ResponsesUserRegisterAdminBusiness;
    business: ResponsesBusinessRegisterAdminBusiness;
}

export interface ResponsesUserRegisterAdminBusiness
{
    id: number;
    role_id: number;
    name: string;
    email: string;
    created_at: string;
    updated_at: string;
}

export interface ResponsesBusinessRegisterAdminBusiness
{
    id: number;
    organization_id: number;
    responsible_user_id: number;
    category_id: number;
    status_id: number;
    created_at: string;
    updated_at: string;
}

export interface ResponsesStatuses
{
    id: number;
    name: string;
}