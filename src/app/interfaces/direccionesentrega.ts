export interface RListDireccionesEntrega {
  correctProcess: boolean;
  data: DireccionesEntrega[];
  message: string;
}

export interface DireccionesEntrega {
  id: number;
  cliente_id: number;
  cedula: string;
  direccion: string;
  estado: string;
  parroquia_id: string;
  comentarios: string;
  parroquia: Parroquia;
  ciudad: Ciudad;
  provincia: Provincia;
  cliente: Cliente;
}

export interface Parroquia {
  id: string;
  parroquia: string;
  ciudad_id: string;
}

export interface Ciudad {
  id: string;
  ciudad: string;
  provincias_id: string;
}

export interface Provincia {
  id: string;
  provincia: string;
}

export interface Cliente {
  id: number;
  usuario_id: number;
  documento: string;
  nombre: string;
  direccion: string;
  telefono: string;
  estado: string;
  imagen: any;
  tipo_documento_id: number;
}
