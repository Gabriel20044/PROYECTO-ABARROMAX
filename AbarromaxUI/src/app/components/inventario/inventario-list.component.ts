import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Producto, ProductoListado } from '../../models/producto.model';
import { ProductoService } from '../../services/producto.service';

@Component({
  selector: 'app-inventario-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inventario-list.component.html',
  styleUrls: ['./inventario-list.component.css'],
})
export class InventarioListComponent implements OnInit {
  productos: Producto[] = [];
  currentPage: number = 0;
  pageSize: number = 10;
  totalPages: number = 0;
  totalElements: number = 0;
  pageNumbers: number[] = [];

  constructor(
    private productoService: ProductoService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadProductos();
  }

  loadProductos(): void {
    this.productoService.getProductos(this.currentPage, this.pageSize).subscribe({
      next: (page: ProductoListado) => {
        if (page && page.data) {
          this.productos = page.data;
          this.totalPages = page.totalPages || 1;
          this.totalElements = page.totalItems || page.data.length;
          this.generatePageNumbers();
        } else if (Array.isArray(page)) {
          this.productos = page;
          this.totalPages = 1;
          this.totalElements = page.length;
        } else {
          console.error('Formato de respuesta inesperado:', page);
          this.productos = [];
        }
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error cargando productos:', error);

        if (error.status === 0) {
          console.error(
            'No se puede conectar al servidor. Verifica que el backend esté corriendo.',
          );
        } else if (error.status === 404) {
          console.error(
            'Endpoint /api/productos no encontrado. Verifica que el backend esté funcionando.',
          );
        } else {
          console.error('Error del servidor:', error.status, error.message);
        }

        this.productos = [];
        this.cdr.detectChanges();
      },
    });
  }

  generatePageNumbers(): void {
    this.pageNumbers = [];
    const startPage = Math.max(1, this.currentPage + 1 - 2);
    const endPage = Math.min(this.totalPages, this.currentPage + 1 + 2);

    for (let i = startPage; i <= endPage; i++) {
      this.pageNumbers.push(i);
    }
  }

  goToPage(page: number): void {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.loadProductos();
    }
  }

  onPageSizeChange(event: any): void {
    this.pageSize = parseInt(event.target.value);
    this.currentPage = 0;
    this.loadProductos();
  }

  editarProducto(id: number): void {
    this.router.navigate(['/inventario/editar', id]);
  }

  eliminarProducto(id: number): void {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      this.productoService.deleteProducto(id).subscribe({
        next: () => {
          this.loadProductos();
        },
        error: (error) => {
          console.error('Error eliminando producto:', error);
        },
      });
    }
  }

  crearNuevo(): void {
    this.router.navigate(['/inventario/crear']);
  }

  exportarExcel(): void {
    this.productoService.exportarExcel().subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);

        const enlace = document.createElement('a');
        enlace.href = url;
        enlace.download = 'productos.xlsx';
        enlace.click();

        window.URL.revokeObjectURL(url);
      },
      error: (error) => {
        console.error('Error al exportar Excel:', error);
      },
    });
  }
}
