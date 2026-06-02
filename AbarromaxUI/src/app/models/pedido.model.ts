export interface Pedido {
  idpedido?: number;
  idcliente: string;
  fechapedido: string;
  estadopedido: string;
  total: number;
  metodopedido: string;
  tipocomprobante: string;
}
