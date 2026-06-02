import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Compra, DetalleCompra } from '../../models/compra.model';
import { CompraService } from '../../services/compra.service';
import { ProveedorService } from '../../services/proveedor.service';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../models/producto.model';
import { Proveedor, ProveedorLista } from '../../models/proveedor.model';

@Component({
  selector: 'app-compra-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './compra-form.component.html',
  styleUrls: ['./compra-form.component.css']
})
export class CompraFormComponent implements OnInit {
  compraForm: FormGroup;
  proveedores: Proveedor[] = [];
  productos: Producto[] = [];
  isEditMode: boolean = false;
  compraId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private compraService: CompraService,
    private proveedorService: ProveedorService,
    private productoService: ProductoService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {
    this.compraForm = this.fb.group({
      serie:        ['', [Validators.required, Validators.maxLength(10)]],
      numero:       ['', [Validators.required, Validators.maxLength(20)]],
      fechaCompra:  ['', Validators.required],
      idProveedor:  [null, Validators.required],
      detalle:      this.fb.array([])
    });
  }

  get detalles(): FormArray {
    return this.compraForm.get('detalle') as FormArray;
  }

  getDetalleGroup(index: number): FormGroup {
    return this.detalles.at(index) as FormGroup;
  }

  ngOnInit(): void {
    this.loadProveedores();
    this.loadProductos();

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.compraId = +params['id'];
        this.loadCompra(this.compraId);
      }
    });
  }

  loadProveedores(): void {
    this.proveedorService.getAllProveedores().subscribe({
      next: (response: ProveedorLista) => {
        this.proveedores = response.data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error cargando proveedores:', err)
    });
  }

  loadProductos(): void {
    this.productoService.getAllProductos().subscribe({
      next: (response: any) => {
        this.productos = response.data ?? response;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error cargando productos:', err)
    });
  }

  loadCompra(id: number): void {
    this.compraService.getCompraById(id).subscribe({
      next: (response: any) => {
        const compra: Compra = response.data ?? response;
        this.compraForm.patchValue({
          serie:       compra.serie,
          numero:      compra.numero,
          fechaCompra: compra.fechaCompra,
          idProveedor: compra.idProveedor
        });
        compra.detalle.forEach(d => this.agregarDetalleExistente(d));
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error cargando compra:', err)
    });
  }

  agregarDetalle(): void {
    this.detalles.push(this.fb.group({
      idProducto:     [null, Validators.required],
      cantidad:       [1,    [Validators.required, Validators.min(1)]],
      precio:         [0,    [Validators.required, Validators.min(0)]],
      subtotal:       [{ value: 0, disabled: true }]
    }));
  }

  agregarDetalleExistente(detalle: DetalleCompra): void {
    this.detalles.push(this.fb.group({
      idProducto:     [detalle.idProducto,     Validators.required],
      cantidad:       [detalle.cantidad,       [Validators.required, Validators.min(1)]],
      precio:         [detalle.precio, [Validators.required, Validators.min(0)]],
      subtotal:       [{ value: detalle.subtotal ?? 0, disabled: true }]
    }));
  }

  eliminarDetalle(index: number): void {
    this.detalles.removeAt(index);
  }

  calcularSubtotal(index: number): void {
    const grupo = this.getDetalleGroup(index);
    const cantidad = grupo.get('cantidad')?.value ?? 0;
    const precio = grupo.get('precio')?.value ?? 0;
    grupo.get('subtotal')?.setValue((cantidad * precio).toFixed(2));
  }

  calcularTotal(): number {
    return this.detalles.controls.reduce((total, control) => {
      return total + (+(control.get('subtotal')?.value ?? 0));
    }, 0);
  }

  onSubmit(): void {
    if (this.compraForm.invalid || this.detalles.length === 0) return;

    const compra: Compra = {
      ...this.compraForm.getRawValue()
    };

    if (this.isEditMode && this.compraId) {
      this.compraService.updateCompra(this.compraId, compra).subscribe({
        next: () => this.router.navigate(['/compras']),
        error: (err) => console.error('Error actualizando compra:', err)
      });
    } else {
      this.compraService.createCompra(compra).subscribe({
        next: () => this.router.navigate(['/compras']),
        error: (err) => console.error('Error creando compra:', err)
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/compras']);
  }
}