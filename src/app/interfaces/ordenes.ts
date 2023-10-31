export interface IRLordenes {
  correctProcess: boolean;
  data: Orden[];
  message: string;
}

export interface Orden {
  id: number;
  cliente_id: number;
  fecha: string;
  estado: string;
  total: string;
  estado_orden_id: number;
  datosfacturacion_id: number;
  direccionesentrega_id: number;
  subtotal12: string;
  subtotaliva0: string;
  subtotal_sin_impuestos: string;
  descuento: string;
  iva: string;
  envio: string;
  factura: Factura | null;
  cliente: Cliente;
  estado_orden: EstadoOrden;
  datos_facturacion: DatosFacturacion;
  direccion_entrega: DireccionEntrega;
  detalles_orden: DetallesOrden[];
}

export interface Factura {
  id: number;
  factura: string;
  estado: string;
  numero_autorizacion: string;
  clave_acceso: string;
  fecha: string;
  descargada: string;
  ordenes_id: number;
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

export interface EstadoOrden {
  id: number;
  estado: string;
}

export interface DatosFacturacion {
  id: number;
  cliente_id: number;
  nombre: string;
  ruc_cedula: string;
  direccion: string;
  ciudad: string;
  telefono: string;
  tipo_documento_id: number;
  estado: string;
}

export interface DireccionEntrega {
  id: number;
  cliente_id: number;
  cedula: string;
  direccion: string;
  estado: string;
  parroquia_id: string;
  comentarios: string;
}

export interface DetallesOrden {
  id: number;
  orden_id: number;
  variante_id: number;
  cantidad: number;
  subtotal: string;
  iva: string;
}
