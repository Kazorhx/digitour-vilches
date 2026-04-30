export interface EventoModel {
    id: number;
    titulo: string;
    encabezado: string;
    texto1: string;
    texto2?: string;
    texto3?: string;
    slug: string;
    fechaHoraEvento: Date;
    imagenPrincipalUrl?: string;
}
