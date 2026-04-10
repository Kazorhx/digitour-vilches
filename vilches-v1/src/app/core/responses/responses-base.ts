export interface ResponsesBase<T>
{
    success: boolean;
    code: number;
    status: string;
    message: string;
    data: T;
}