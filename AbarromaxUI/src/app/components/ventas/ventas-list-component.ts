import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Venta } from '../../models/venta.model';
import { VentaService } from '../../services/venta.service';

@Component({
  selector: 'app-ventas-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ventas-list.component.html',
  styleUrls: ['./ventas-list.component.css']
})
export class VentasListComponent implements OnInit {
  ventas: Venta[] = [];

  constructor(
    private ventaService: VentaService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadVentas();
  }

  loadVentas(): void {
    this.ventaService.getAllVentas().subscribe({
      next: (response) => {
        this.ventas = response.data;
        this.cdr.detectChanges();        
      },
      error: (err) => console.error('Error cargando ventas:', err)
    });
  }

  crearNueva(): void {
    this.router.navigate(['/ventas/crear']);
  }

  editarVenta(id: number): void {
    this.router.navigate(['/ventas/editar', id]);
  }

  eliminarVenta(id: number): void {
    if (confirm('¿Eliminar esta venta?')) {
      this.ventaService.deleteVenta(id).subscribe({
        next: () => this.loadVentas(),
        error: (err) => console.error('Error eliminando venta:', err)
      });
    }
  }

  getEstadoTexto(estado?: number): string {
    return estado === 1 ? 'Activo' : 'Anulado';
  }
}