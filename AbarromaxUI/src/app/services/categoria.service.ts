import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Categoria, CategoriaPage } from '../models/categoria.model';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {
  constructor(private apiService: ApiService) {}

  getAllCategorias(): Observable<CategoriaPage> {
    return this.apiService.get<CategoriaPage>('/categorias');
  }

  getCategoriaById(id: number): Observable<Categoria> {
    return this.apiService.get<Categoria>(`/categorias/${id}`);
  }

  createCategoria(categoria: Categoria): Observable<Categoria> {
    return this.apiService.post<Categoria>('/categorias', categoria);
  }

  updateCategoria(id: number, categoria: Categoria): Observable<Categoria> {
    return this.apiService.put<Categoria>(`/categorias/${id}`, categoria);
  }

  deleteCategoria(id: number): Observable<void> {
    return this.apiService.delete<void>(`/categorias/${id}`);
  }
}
