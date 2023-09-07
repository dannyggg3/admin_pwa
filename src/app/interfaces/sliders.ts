export interface RListSliders {
  correctProcess: boolean;
  data: ListSliders[];
  message: string;
}

export interface ListSliders {
  id: number;
  titulo: string;
  descripcion: string;
  estado: string;
  imagen: string;
}
