export interface PerfilModel {
    user_type: string;
    user: User;

}

export interface User {
    nickname: string;
    phone: string;
    email: string;
    code: string;
    commune: string;
    birth_year: string;
    gender: string;
    points: string;
}