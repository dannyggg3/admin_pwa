export interface RListCategorias {
  correctProcess: boolean;
  data: ListCategorias[];
  message: string;
}

export interface ListCategorias {
  id: number;
  nombre: string;
  padre: ListCategorias | null;
  estado: string;
  imagen: string;
  productos: any[];
}
