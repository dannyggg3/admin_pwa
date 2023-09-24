export interface RListBanners {
  correctProcess: boolean;
  data: ListBanners[];
  message: string;
}

export interface ListBanners {
  id: number;
  titulo: string;
  estado: string;
  imagen: string;
  oferta: string;
  descripcion: string;
  link: string;
}
