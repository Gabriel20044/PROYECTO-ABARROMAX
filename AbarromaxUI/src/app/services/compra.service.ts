import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Compra, CompraListado } from '../models/compra.model';

@Injectable({
  providedIn: 'root'
})
export class CompraService {
  constructor(private apiService: ApiService) {}

  getAllCompras(): Observable<CompraListado> {
    return this.apiService.get<CompraListado>('/compras');
  }

  getCompraById(id: number): Observable<Compra> {
    return this.apiService.get<Compra>(`/compras/${id}`);
  }

  getComprasByEstado(estado: number): Observable<Compra[]> {
    return this.apiService.get<Compra[]>(`/compras/estado/${estado}`);
  }

  createCompra(compra: Compra): Observable<Compra> {
    return this.apiService.post<Compra>('/compras', compra);
  }

  updateCompra(id: number, compra: Compra): Observable<Compra> {
    return this.apiService.put<Compra>(`/compras/${id}`, compra);
  }

  deleteCompra(id: number): Observable<void> {
    return this.apiService.delete<void>(`/compras/${id}`);
  }
}
