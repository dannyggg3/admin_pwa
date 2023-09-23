export interface RListProvincias {
  correctProcess: boolean;
  data: ListProvincias;
  message: string;
}

export interface ListProvincias {
  provincias: Provincia[];
  ciudades: Ciudad[];
  parroquias: Parroquia[];
}

export interface Provincia {
  id: string;
  provincia: string;
}

export interface Ciudad {
  id: string;
  ciudad: string;
  provincias_id: string;
}

export interface Parroquia {
  id: string;
  parroquia: string;
  ciudad_id: string;
}
