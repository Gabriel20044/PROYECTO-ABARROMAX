export interface DetalleCompra {
  idDetalle?: number;
  idCompra?: number;
  idProducto?: number;
  nombreProducto?: string;
  cantidad?: number;
  precio?: number;
  subtotal?: number;
}

export interface Compra {
  idCompra?: number;
  serie: string;
  numero: string;
  fechaCompra: string;
  idProveedor: number;
  nombreProveedor?: string;
  estado?: number;
  usrReg?: number;
  fecReg?: string;
  detalle: DetalleCompra[];
  estadoTexto?: string;
}

export interface CompraListado {
  totalItems: number;
  data: Compra[];
  success: boolean;
}