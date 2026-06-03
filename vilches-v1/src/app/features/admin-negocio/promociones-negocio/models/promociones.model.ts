export interface PromocionModel {
    id: number;
    titulo: string;
    encabezado: string;
    texto1: string;
    texto2?: string;
    texto3?: string;
    slug: string;
    imagenPrincipalUrl?: string;
    available_promotions?: number;
}
