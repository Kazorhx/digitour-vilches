export interface Colaborador {
  nombre: string;
  rol: string;
  avatar: string;
}

export interface Organizador {
  nombre: string;
  avatar: string;
  descripcion: string;
  instagram?: string;
  facebook?: string;
  whatsapp?: string;
}

export interface Evento {
  id: number;
  nombre: string;
  descripcion: string;
  eslogan?: string;
  fecha: string;
  hora: string;
  ubicacion: string;
  imagen_portada: string;
  cupo_total: number;
  cupo_disponible: number;
  puntos: number;
  categoria: string;
  tags: string[];
  incluye: string[];
  organizador: Organizador;
  colaboradores: Colaborador[];
}
