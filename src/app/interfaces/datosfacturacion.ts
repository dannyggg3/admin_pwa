export interface RListDatosFacturacion {
  correctProcess: boolean;
  data: ListDatosFacturacion[];
  message: string;
}

export interface ListDatosFacturacion {
  id: number;
  cliente_id: number;
  nombre: string;
  ruc_cedula: string;
  direccion: string;
  ciudad: string;
  telefono: string;
  estado: string;
  tipo_documento_id: number;
  cliente: Cliente;
  tipo_documento: TipoDocumento;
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

export interface TipoDocumento {
  id: number;
  nombre: string;
  valor: string;
}
