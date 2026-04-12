import { Organizador, Colaborador } from './evento.model';

export interface Pack {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  duracion: string;
  imagen_portada: string;
  categoria: string;
  tags: string[];
  incluye: string[];
  organizador: Organizador;
  colaboradores: Colaborador[];
}
