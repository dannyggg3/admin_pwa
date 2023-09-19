export interface RListClientes {
  correctProcess: boolean
  data: ListClientes[]
  message: string
}

export interface ListClientes {
  id: number
  usuario_id: number
  documento: string
  nombre: string
  direccion: string
  telefono: string
  estado: string
  imagen: any
  tipo_documento_id: number
  usuario: Usuario
  tipo_documento: TipoDocumento
}

export interface Usuario {
  id: number
  name: string
  email: string
  email_verified_at: string
  created_at: string
  updated_at: string
  rol_id: number
}

export interface TipoDocumento {
  id: number
  nombre: string
  valor: string
}
