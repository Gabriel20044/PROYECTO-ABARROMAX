import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Venta, DetalleVenta } from '../../models/venta.model';
import { VentaService } from '../../services/venta.service';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-venta-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './venta-form.component.html',
  styleUrls: ['./venta-form.component.css']
})
export class VentaFormComponent implements OnInit {
  ventaForm: FormGroup;
  productos: Producto[] = [];
  isEditMode: boolean = false;
  ventaId: number | null = null;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private ventaService: VentaService,
    private productoService: ProductoService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {
    this.ventaForm = this.fb.group({
      serie:         ['', [Validators.required, Validators.maxLength(10)]],
      numero:        ['', [Validators.required, Validators.maxLength(20)]],
      fechaVenta:    ['', Validators.required],
      clienteNombre: ['', [Validators.required, Validators.maxLength(200)]],
      detalle:       this.fb.array([])
    });
  }

  get detalles(): FormArray {
    return this.ventaForm.get('detalle') as FormArray;
  }

  getDetalleGroup(index: number): FormGroup {
    return this.detalles.at(index) as FormGroup;
  }

  ngOnInit(): void {
    this.loadProductos();

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.ventaId = +params['id'];
        this.loadVenta(this.ventaId);
      }
    });
  }

  loadProductos(): void {
    this.productoService.getProductosActivos().subscribe({
      next: (response: any) => {
        this.productos = response.data ?? response;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error cargando productos:', err)
    });
  }

  loadVenta(id: number): void {
    this.ventaService.getVentaById(id).subscribe({
      next: (response: any) => {
        const venta: Venta = response.data ?? response;
        this.ventaForm.patchValue({
          serie:         venta.serie,
          numero:        venta.numero,
          fechaVenta:    venta.fechaVenta,
          clienteNombre: venta.clienteNombre
        });
        venta.detalle.forEach(d => this.agregarDetalleExistente(d));
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error cargando venta:', err)
    });
  }

  agregarDetalle(): void {
    this.detalles.push(this.fb.group({
      idProducto: [null, Validators.required],
      cantidad:   [1,   [Validators.required, Validators.min(1)]],
      precio:     [0,   [Validators.required, Validators.min(0)]],
      subtotal:   [{ value: 0, disabled: true }]
    }));
  }

  agregarDetalleExistente(detalle: DetalleVenta): void {
    this.detalles.push(this.fb.group({
      idProducto: [detalle.idProducto, Validators.required],
      cantidad:   [detalle.cantidad,   [Validators.required, Validators.min(1)]],
      precio:     [detalle.precio,     [Validators.required, Validators.min(0)]],
      subtotal:   [{ value: detalle.subtotal ?? 0, disabled: true }]
    }));
  }

  eliminarDetalle(index: number): void {
    this.detalles.removeAt(index);
  }

  calcularSubtotal(index: number): void {
    const grupo = this.getDetalleGroup(index);
    const cantidad = grupo.get('cantidad')?.value ?? 0;
    const precio   = grupo.get('precio')?.value   ?? 0;
    grupo.get('subtotal')?.setValue((cantidad * precio).toFixed(2));
  }

  calcularTotal(): number {
    return this.detalles.controls.reduce((total, control) => {
      return total + (+(control.get('subtotal')?.value ?? 0));
    }, 0);
  }

  onSubmit(): void {
    if (this.ventaForm.invalid || this.detalles.length === 0) return;

    this.errorMessage = null;
    const venta: Venta = this.ventaForm.getRawValue();

    if (this.isEditMode && this.ventaId) {
      this.ventaService.updateVenta(this.ventaId, venta).subscribe({
        next: () => this.router.navigate(['/ventas']),
        error: (err) => {
          this.errorMessage = err.error?.message
            ?? 'Error al actualizar la venta';
          this.cdr.detectChanges();
        }
      });
    } else {
      this.ventaService.createVenta(venta).subscribe({
        next: () => this.router.navigate(['/ventas']),
        error: (err) => {
          this.errorMessage = err.error?.message
            ?? 'Error al registrar la venta';
          this.cdr.detectChanges();
        }
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/ventas']);
  }
}
