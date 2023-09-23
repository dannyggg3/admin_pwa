export interface RListEmpresa {
  correctProcess: boolean;
  data: Empresa;
  message: string;
}

export interface Empresa {
  id: number;
  ruc: string;
  razon_social: string;
  direccion: string;
  obligado_contabilidad: any;
  regimen: string;
  logo: any;
  ambiente: string;
  establecimiento: string;
  punto_emision: string;
  secuencial: string;
  archivop12: any;
  usuario: string;
  clave: string;
}
