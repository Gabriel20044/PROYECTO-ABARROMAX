import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Proveedor } from '../models/proveedor.model';

@Injectable({
  providedIn: 'root'
})
export class ProveedorService {
  constructor(private apiService: ApiService) {}

  getAllProveedores(): Observable<any> {
    return this.apiService.get<any>('/proveedores');
  }

  getProveedoresActivos(): Observable<Proveedor[]> {
    return this.apiService.get<Proveedor[]>('/proveedores/activos');
  }

  getProveedorById(id: number): Observable<Proveedor> {
    return this.apiService.get<Proveedor>(`/proveedores/${id}`);
  }

  createProveedor(proveedor: Proveedor): Observable<Proveedor> {
    return this.apiService.post<Proveedor>('/proveedores', proveedor);
  }

  updateProveedor(id: number, proveedor: Proveedor): Observable<Proveedor> {
    return this.apiService.put<Proveedor>(`/proveedores/${id}`, proveedor);
  }

  deleteProveedor(id: number): Observable<void> {
    return this.apiService.delete<void>(`/proveedores/${id}`);
  }
}
