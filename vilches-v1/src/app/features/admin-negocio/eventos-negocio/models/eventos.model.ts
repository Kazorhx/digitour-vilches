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
    capacity: number | null;
    reward_points: number;
    colaboradorId?: number | null;
    colaboradorIds?: number[];
}
