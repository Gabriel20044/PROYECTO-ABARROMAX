import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Pedido } from '../models/pedido.model';

@Injectable({
  providedIn: 'root'
})
export class PedidoService {
  constructor(private apiService: ApiService) {}

  getAllPedidos(): Observable<Pedido[]> {
    return this.apiService.get<Pedido[]>('/pedidos');
  }

  getPedidoById(id: number): Observable<Pedido> {
    return this.apiService.get<Pedido>(`/pedidos/${id}`);
  }

  createPedido(pedido: Pedido): Observable<Pedido> {
    return this.apiService.post<Pedido>('/pedidos', pedido);
  }

  updatePedido(id: number, pedido: Pedido): Observable<Pedido> {
    return this.apiService.put<Pedido>(`/pedidos/${id}`, pedido);
  }

  deletePedido(id: number): Observable<void> {
    return this.apiService.delete<void>(`/pedidos/${id}`);
  }
}
