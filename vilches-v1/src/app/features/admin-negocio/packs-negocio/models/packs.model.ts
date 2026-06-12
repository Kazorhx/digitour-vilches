export interface PackModel {
    id: number;
    titulo: string;
    encabezado?: string | null;
    texto1: string;
    texto2?: string | null; // Collaborator business ID (saved in text_2)
    texto3?: string | null; // Deleted
    slug: string;
    imagenPrincipalUrl?: string;
    colaboradorId?: number | null;
    colaboradorIds?: number[];
}
