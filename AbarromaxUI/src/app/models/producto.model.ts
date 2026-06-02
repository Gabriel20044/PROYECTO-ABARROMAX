export interface Producto {
  idproducto?: number;
  codProducto: string;
  nombre: string;
  descripcion?: string;
  idcategoria?: number;
  nombreCategoria?: string;
  stockActual: number;
  precioUnitario: number;
  activo?: boolean;
}

export interface ProductoListado {
  totalItems: number,
  data: Producto[];
  size: number;
  success: boolean;
  totalPages: number,
  currentPage: number
}

export interface ProductoEdicion {
  data: Producto;
  success: boolean;
}