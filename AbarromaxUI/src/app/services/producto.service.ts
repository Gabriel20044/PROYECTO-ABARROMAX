import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ApiService } from './api.service';
import { Producto } from '../models/producto.model';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private apiUrl = 'http://localhost:8080/api';
  constructor(
    private apiService: ApiService,
    private http: HttpClient,
  ) {}

  getProductos(page: number = 0, size: number = 10): Observable<any> {
    const params = new HttpParams().set('page', page.toString()).set('size', size.toString());

    return this.apiService.get<any>('/productos', params);
  }

  getAllProductos(): Observable<Producto[]> {
    return this.apiService.get<Producto[]>('/productos/todos');
  }

  getProductoById(id: number): Observable<Producto> {
    return this.apiService.get<Producto>(`/productos/${id}`);
  }

  createProducto(producto: Producto): Observable<Producto> {
    return this.apiService.post<Producto>('/productos', producto);
  }

  updateProducto(id: number, producto: Producto): Observable<Producto> {
    return this.apiService.put<Producto>(`/productos/${id}`, producto);
  }

  deleteProducto(id: number): Observable<void> {
    return this.apiService.delete<void>(`/productos/${id}`);
  }

  getProductosActivos(): Observable<Producto[]> {
    return this.apiService.get<Producto[]>('/productos/activos');
  }

  exportarExcel(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/productos/exportar/excel`, {
      responseType: 'blob',
    });
  }
}
