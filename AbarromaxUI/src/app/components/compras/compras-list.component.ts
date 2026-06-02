import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Compra } from '../../models/compra.model';
import { CompraService } from '../../services/compra.service';

@Component({
  selector: 'app-compras-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './compras-list.component.html',
  styleUrls: ['./compras-list.component.css']
})
export class ComprasListComponent implements OnInit {
  compras: Compra[] = [];

  constructor(
    private compraService: CompraService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCompras();
  }

  loadCompras(): void {
    this.compraService.getAllCompras().subscribe({
      next: (response) => {
        this.compras = response.data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error cargando compras:', err)
    });
  }

  crearNueva(): void {
    this.router.navigate(['/compras/crear']);
  }

  editarCompra(id: number): void {
    this.router.navigate(['/compras/editar', id]);
  }

  eliminarCompra(id: number): void {
    if (confirm('¿Eliminar esta compra?')) {
      this.compraService.deleteCompra(id).subscribe({
        next: () => this.loadCompras(),
        error: (err) => console.error('Error eliminando compra:', err)
      });
    }
  }

  getEstadoTexto(estado?: number): string {
    return estado === 1 ? 'Activo' : 'Anulado';
  }
}