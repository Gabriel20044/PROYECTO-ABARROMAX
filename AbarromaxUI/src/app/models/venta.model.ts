export interface DetalleVenta {
  idVentaDet?: number;
  idVenta?: number;
  idProducto?: number;
  nombreProducto?: string;
  cantidad?: number;
  precio?: number;
  subtotal?: number;
}

export interface Venta {
  idVenta?: number;
  serie?: string;
  numero?: string;
  fechaVenta?: string;
  clienteNombre?: string;
  estado?: number;
  usrReg?: number;
  fecReg?: string;
  detalle: DetalleVenta[];
  estadoTexto?: string;
}

export interface VentaListado {
  totalItems: number;
  data: Venta[];
  success: boolean;
}