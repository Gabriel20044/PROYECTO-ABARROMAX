export interface Proveedor {
  idproveedor?: number;
  ruc: string;
  razonSocial: string;
  telefono?: string;
  email?: string;
  activo?: boolean;
}

export interface ProveedorLista {
  totalItems: number;
  data: Proveedor[];
  success: boolean;
}