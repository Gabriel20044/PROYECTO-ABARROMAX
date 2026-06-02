import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Producto } from '../../models/producto.model';
import { ProductoService } from '../../services/producto.service';
import { CategoriaService } from '../../services/categoria.service';
import { Categoria, CategoriaPage } from '../../models/categoria.model';

@Component({
  selector: 'app-inventario-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './inventario-form.component.html',
  styleUrls: ['./inventario-form.component.css']
})
export class InventarioFormComponent implements OnInit {
  productoForm: FormGroup;
  categorias: Categoria[] = [];
  isEditMode: boolean = false;
  productoId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private productoService: ProductoService,
    private categoriaService: CategoriaService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {
    this.productoForm = this.fb.group({
      idproducto:     [null],
      codProducto:    ['', [Validators.required, Validators.maxLength(50)]],
      nombre:         ['', [Validators.required, Validators.maxLength(100)]],
      descripcion:    ['', [Validators.maxLength(255)]],
      idcategoria:    [null],
      stockActual:    [0,    [Validators.required, Validators.min(0)]],
      precioUnitario: [0,    [Validators.required, Validators.min(0)]],  // 👈 min(0) en vez de min(0.01)
      activo:         [true]
    });
  }

  ngOnInit(): void {
    this.loadCategorias();

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.productoId = +params['id'];
        this.loadProducto(this.productoId);
      }
    });    
  }

  loadCategorias(): void {
    this.categoriaService.getAllCategorias().subscribe({
      next: (response) => {
        this.categorias = response.data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error cargando categorías:', err)
    });
  }

  loadProducto(id: number): void {
    this.productoService.getProductoById(id).subscribe({
      next: (response: any) => this.productoForm.patchValue(response.data),
      error: (err) => console.error('Error cargando producto:', err)
    });
  }

  onSubmit(): void {
    if (this.productoForm.invalid) return;

    const producto: Producto = this.productoForm.value;

    if (this.isEditMode && this.productoId) {
      this.productoService.updateProducto(this.productoId, producto).subscribe({
        next: () => this.router.navigate(['/inventario']),
        error: (err) => console.error('Error actualizando producto:', err)
      });
    } 
    else {
      this.productoService.createProducto(producto).subscribe({
        next: () => this.router.navigate(['/inventario']),
        error: (err) => console.error('Error creando producto:', err)
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/inventario']);
  }  
}