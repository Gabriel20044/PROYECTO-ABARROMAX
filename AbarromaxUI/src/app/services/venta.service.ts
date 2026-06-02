import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Venta, VentaListado } from '../models/venta.model';

@Injectable({
  providedIn: 'root'
})
export class VentaService {

  constructor(private apiService: ApiService) {}

  getAllVentas(): Observable<VentaListado> {
    return this.apiService.get<VentaListado>('/ventas');
  }

  getVentaById(id: number): Observable<any> {
    return this.apiService.get<any>(`/ventas/${id}`);
  }

  createVenta(venta: Venta): Observable<any> {
    return this.apiService.post<any>('/ventas', venta);
  }

  updateVenta(id: number, venta: Venta): Observable<any> {
    return this.apiService.put<any>(`/ventas/${id}`, venta);
  }

  deleteVenta(id: number): Observable<any> {
    return this.apiService.delete<any>(`/ventas/${id}`);
  }
}