export interface RListVariantes {
  correctProcess: boolean;
  data: Variante[];
  message: string;
}

export interface Variante {
  id: number;
  producto_id: number;
  color: string;
  talla: string;
  stock: number;
  estado: string;
  codigo_color: any;
  precio: string;
}
