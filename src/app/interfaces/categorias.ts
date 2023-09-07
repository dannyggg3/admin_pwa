export interface RListCategorias {
  correctProcess: boolean;
  data: ListCategorias[];
  message: string;
}

export interface ListCategorias {
  id: number;
  nombre: string;
  estado: string;
  imagen: string;
  productos: any[];
}
