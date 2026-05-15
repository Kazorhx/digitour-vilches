export interface RequestsRegisterAdminBusiness
{
    token: string;
    name: string;
    password: string;
}

export interface RequestsEditAdminBusiness
{
    name: string;
    email: string;
    phone: string;
    status_id: number;
}