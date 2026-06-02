import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models/auth.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.authService.logout();
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.markFormGroupTouched(this.loginForm);
      return;
    }

    this.errorMessage = '';
    
    const loginRequest: LoginRequest = {
      username: this.loginForm.value.username.trim(),
      password: this.loginForm.value.password
    };

    this.authService.login(loginRequest).subscribe({
      next: (response) => {        
        if (response && response.success) {
          this.authService.saveUserInfo({
            username:  response.data.username,
            email:     response.data.email,
            roles:     response.data.roles     || 'USER',
            nombres:   response.data.nombres,
            apellidos: response.data.apellidos,
            activo:    response.data.activo    ?? true
          });

          this.router.navigate(['/home']);
        } else {
          this.errorMessage = 'Credenciales inválidas';
          this.cdr.detectChanges();
        }
      },
      error: (error) => {        
        if (error.status === 0) {
          this.errorMessage = 'No se puede conectar al servidor. Verifica que el backend esté corriendo en http://localhost:8080';
        } else if (error.status === 401) {
          this.errorMessage = 'Usuario o contraseña incorrectos.';
          this.cdr.detectChanges();
        } else if (error.status === 404) {
          this.errorMessage = 'Endpoint no encontrado. Verifica que la API esté funcionando correctamente.';
        } else {
          this.errorMessage = `Error del servidor (${error.status}): ${error.message || 'Error desconocido'}`;
        }
      }
    });
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }
}
