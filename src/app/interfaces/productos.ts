export interface RListaProductos {
  correctProcess: boolean;
  data: Data;
  message: string;
}

export interface Data {
  productos: Producto[];
  categorias: Categoria[];
  marcas: Marca[];
}

export interface Producto {
  id: number;
  categoria_id: number;
  marca_id: number;
  nombre: string;
  descripcion: string;
  precio: string;
  estado: string;
  imagen: any;
  caracteristicas: string;
  categoria: Categoria;
  marca: Marca;
}

export interface Categoria {
  id: number;
  nombre: string;
  estado: string;
  imagen: string;
}

export interface Marca {
  id: number;
  nombre: string;
  estado: string;
  imagen: any;
}
